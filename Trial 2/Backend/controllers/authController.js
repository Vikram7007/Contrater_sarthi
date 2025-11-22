import crypto from "crypto";
import nodemailer from "nodemailer";

// In-memory OTP store (use Redis in production)
const otps = new Map();

const OTP_EXPIRE_MS = 5 * 60 * 1000; // 5 minutes

// Generate 4-digit OTP
const generateOtp = () => {
  return String(Math.floor(1000 + Math.random() * 9000));
};

// Create nodemailer transporter using env SMTP config
const createTransporter = () => {
  const host = process.env.EMAIL_HOST;
  const port = process.env.EMAIL_PORT ? Number(process.env.EMAIL_PORT) : 465;
  const secure = (process.env.EMAIL_SECURE === "true") || port === 465;
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  if (!host || !user || !pass) {
    console.warn("⚠️ EMAIL not configured. Set EMAIL_HOST, EMAIL_USER, EMAIL_PASS in .env");
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass,
    },
  });
};

// ===========================
// ⭐ SEND OTP (Email)
// ===========================
export const requestOtp = async (req, res) => {
  try {
    const { email, phone, channel } = req.body;

    if (!email && !phone) {
      return res.status(400).json({
        success: false,
        message: "Email or phone required",
      });
    }

    const otp = generateOtp();
    const id = crypto.randomUUID();
    const expiresAt = Date.now() + OTP_EXPIRE_MS;

    // Save OTP (keyed by id)
    otps.set(id, { otp, expiresAt, email, phone });

    console.log(`👉 OTP Generated: ${otp} (for testing)`);

    // If client requested SMS channel, but you chose email-only free option,
    // you can fallback to email if phone exists. Here we handle email sending:
    if ((channel === "email" || !channel) && email) {
      const transporter = createTransporter();
      if (!transporter) {
        return res.status(500).json({
          success: false,
          message: "Email transporter not configured on server (.env missing)."
        });
      }

      const mailOptions = {
        from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
        to: email,
        subject: "Your OTP for Contractor Login",
        text: `Your login OTP is ${otp}. It will expire in 5 minutes. Do not share this with anyone.`,
        html: `<p>Your login OTP is <strong>${otp}</strong>.</p><p>This OTP will expire in 5 minutes.</p><p><small>Do not share this with anyone.</small></p>`
      };

      try {
        const info = await transporter.sendMail(mailOptions);
        console.log("📧 Email sent:", info.messageId || info.response);
      } catch (mailErr) {
        console.error("❌ Error sending email OTP:", mailErr);
        return res.status(500).json({
          success: false,
          message: "Failed to send OTP email",
          error: mailErr.message
        });
      }
    } else {
      // If someone requested 'sms' channel but we're doing email-only free option,
      // respond OK but note in logs.
      if (channel === "sms") {
        console.log("ℹ️ SMS channel requested but email-OTP option chosen. Sending email instead if email provided.");
        if (email) {
          // send email as above (duplicating to be safe)
          const transporter = createTransporter();
          if (transporter) {
            try {
              await transporter.sendMail({
                from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
                to: email,
                subject: "Your OTP for Contractor Login",
                text: `Your login OTP is ${otp}. It will expire in 5 minutes. Do not share this with anyone.`,
                html: `<p>Your login OTP is <strong>${otp}</strong>.</p><p>This OTP will expire in 5 minutes.</p>`
              });
            } catch (err) {
              console.error("❌ Email fallback failed:", err);
            }
          }
        }
      }
    }

    // Return id so client can optionally track — not required for simple flow
    return res.json({
      success: true,
      message: "OTP sent (email)",
      id,
    });
  } catch (err) {
    console.error("❌ OTP send error:", err);
    res.status(500).json({
      success: false,
      message: "Failed to send OTP",
    });
  }
};

// ===========================
// ⭐ VERIFY OTP
// ===========================
export const verifyOtp = async (req, res) => {
  try {
    const { email, phone, otp } = req.body;

    if (!otp) {
      return res.status(400).json({
        success: false,
        message: "OTP is required",
      });
    }

    let foundKey = null;

    // Find OTP entry (match by email or phone)
    for (const [key, val] of otps.entries()) {
      if (val.expiresAt < Date.now()) {
        otps.delete(key);
        continue;
      }

      if (
        (email && val.email === email) ||
        (phone && val.phone === phone)
      ) {
        if (val.otp === otp) {
          foundKey = key;
          break;
        }
      }
    }

    if (!foundKey) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP or OTP expired",
      });
    }

    const record = otps.get(foundKey);
    otps.delete(foundKey);

    return res.json({
      success: true,
      message: "OTP verified successfully",
      email: record.email || null,
      phone: record.phone || null,
    });
  } catch (err) {
    console.error("❌ Verify OTP error:", err);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
