const User = require('../models/User');

const initializeAdmin = async () => {
    try {
        const adminEmail = process.env.INITIAL_ADMIN_EMAIL;
        const adminPassword = process.env.INITIAL_ADMIN_PASSWORD;

        if (!adminEmail || !adminPassword) {
            console.log("⚠️ Admin credentials not found in environment variables. Skipping sync.");
            return;
        }

        const adminExists = await User.findOne({ email: adminEmail });

        if (!adminExists) {
            // FIX: Pass the PLAIN password. 
            // Your User model's pre-save hook will hash it correctly.
            await User.create({
                name: "Raj Singh",
                email: adminEmail,
                password: adminPassword, 
                role: 'admin'
            });
            console.log(`✅ Admin account created: ${adminEmail}`);
        } else {
            // FIX: Pass plain password and save. 
            // The pre-save hook in your model will detect the change and hash it once.
            adminExists.password = adminPassword;
            adminExists.role = 'admin';
            await adminExists.save();
            console.log(`✅ Admin ${adminEmail} credentials synced.`);
        }
    } catch (err) {
        console.error("❌ Admin Initialization Error:", err);
    }
};

module.exports = initializeAdmin;