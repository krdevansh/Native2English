import sendEmail from '../utils/sendEmail';

export const sendOTPEmail = async (email: string, otp: string): Promise<void> => {
  const html = `
    <div style="font-family: 'Poppins', sans-serif; max-width: 480px; margin: 0 auto; padding: 32px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 24px;">
      <div style="background: rgba(255,255,255,0.95); border-radius: 20px; padding: 32px; text-align: center;">
        <h1 style="color: #4f46e5; margin-bottom: 8px; font-size: 28px;">Native2English</h1>
        <p style="color: #64748b; font-size: 14px; margin-bottom: 24px;">Your OTP for verification</p>
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 16px; padding: 24px; margin-bottom: 24px;">
          <p style="color: white; font-size: 12px; letter-spacing: 2px; margin-bottom: 8px;">VERIFICATION CODE</p>
          <h2 style="color: white; font-size: 42px; letter-spacing: 12px; margin: 0;">${otp}</h2>
        </div>
        <p style="color: #94a3b8; font-size: 12px;">This code expires in 10 minutes</p>
        <p style="color: #94a3b8; font-size: 12px;">If you didn't request this, please ignore this email.</p>
      </div>
    </div>
  `;
  await sendEmail(email, 'Native2English - OTP Verification', html);
};

export const sendWelcomeEmail = async (email: string, name: string): Promise<void> => {
  const html = `
    <div style="font-family: 'Poppins', sans-serif; max-width: 480px; margin: 0 auto; padding: 32px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 24px;">
      <div style="background: rgba(255,255,255,0.95); border-radius: 20px; padding: 32px; text-align: center;">
        <h1 style="color: #4f46e5; margin-bottom: 8px;">Welcome, ${name}! 🎉</h1>
        <p style="color: #64748b; margin-bottom: 24px;">Your journey to English fluency starts now!</p>
        <p style="color: #64748b;">Start your first lesson and earn XP points!</p>
      </div>
    </div>
  `;
  await sendEmail(email, 'Welcome to Native2English!', html);
};
