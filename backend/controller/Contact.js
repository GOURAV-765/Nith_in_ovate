const Contact = require("../models/Contact");
const nodemailer = require("nodemailer");

// Configure nodemailer
const transporter = nodemailer.createTransport({
   service: "gmail",
   auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
   },
});

exports.sendContactMessage = async (req, res) => {
   try {
      const { name, email, subject, message } = req.body;

      if (!name || !email || !subject || !message) {
         return res.status(400).json({
            success: false,
            message: "All fields are required",
         });
      }

      // Save contact message to database
      const contact = new Contact({
         name,
         email,
         subject,
         message,
      });

      await contact.save();

      // Try to send emails (but don't fail if email sending fails)
      let emailsSent = false;
      try {
         if ( process.env.EMAIL_PASSWORD) {
            // Send email to Nithin
            const mailOptions = {
               from: process.env.EMAIL_USER || "nithin30302@gmail.com",
               to: process.env.NITHIN_EMAIL || "nithin30302@gmail.com",
               subject: `New Contact Form Submission: ${subject}`,
               html: `
                  <h2>New Contact Message</h2>
                  <p><strong>From:</strong> ${name} (${email})</p>
                  <p><strong>Subject:</strong> ${subject}</p>
                  <p><strong>Message:</strong></p>
                  <p>${message}</p>
                  <hr/>
                  <p><small>Received at: ${new Date().toLocaleString()}</small></p>
               `,
            };

            // Send confirmation email to visitor
            const confirmationEmail = {
               from: process.env.EMAIL_USER || "nithin30302@gmail.com",
               to: email,
               subject: "We received your message",
               html: `
                  <h2>Thank you for reaching out!</h2>
                  <p>Hi ${name},</p>
                  <p>We've received your message and will get back to you as soon as possible.</p>
                  <p><strong>Your Message Details:</strong></p>
                  <p><strong>Subject:</strong> ${subject}</p>
                  <p><strong>Message:</strong> ${message}</p>
                  <hr/>
                  <p>Best regards,<br/>Nithin's Portfolio Team</p>
               `,
            };

            // Send both emails
            await transporter.sendMail(mailOptions);
            await transporter.sendMail(confirmationEmail);
            emailsSent = true;
            console.log("✅ Contact emails sent successfully");
         } else {
            console.log("⚠️  Email credentials not configured, skipping email notifications");
         }
      } catch (emailError) {
         console.log("⚠️  Error sending emails (message still saved):", emailError.message);
      }

      return res.status(200).json({
         success: true,
         message: emailsSent 
            ? "Message sent successfully! You will receive a confirmation email shortly."
            : "Message sent successfully! We'll get back to you soon.",
         data: contact,
      });
   } catch (error) {
      console.log("❌ Error in sendContactMessage:", error);
      console.log("Error details:", {
         message: error.message,
         name: error.name,
         stack: error.stack?.split('\n')[0]
      });
      
      return res.status(500).json({
         success: false,
         message: "Error sending message. Please try again later.",
         error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
   }
};

exports.getAllContactMessages = async (req, res) => {
   try {
      const contacts = await Contact.find().sort({ createdAt: -1 });

      return res.status(200).json({
         success: true,
         message: "All contact messages fetched successfully",
         data: contacts,
      });
   } catch (error) {
      console.log("Error fetching contact messages:", error);
      return res.status(500).json({
         success: false,
         message: "Error fetching contact messages",
      });
   }
};

exports.getContactMessage = async (req, res) => {
   try {
      const { id } = req.params;

      const contact = await Contact.findById(id);

      if (!contact) {
         return res.status(404).json({
            success: false,
            message: "Contact message not found",
         });
      }

      // Mark as read
      contact.status = "read";
      await contact.save();

      return res.status(200).json({
         success: true,
         message: "Contact message fetched successfully",
         data: contact,
      });
   } catch (error) {
      console.log("Error fetching contact message:", error);
      return res.status(500).json({
         success: false,
         message: "Error fetching contact message",
      });
   }
};

exports.updateContactStatus = async (req, res) => {
   try {
      const { id } = req.params;
      const { status } = req.body;

      if (!["pending", "read", "replied"].includes(status)) {
         return res.status(400).json({
            success: false,
            message: "Invalid status",
         });
      }

      const contact = await Contact.findByIdAndUpdate(
         id,
         { status },
         { new: true }
      );

      if (!contact) {
         return res.status(404).json({
            success: false,
            message: "Contact message not found",
         });
      }

      return res.status(200).json({
         success: true,
         message: "Status updated successfully",
         data: contact,
      });
   } catch (error) {
      console.log("Error updating contact status:", error);
      return res.status(500).json({
         success: false,
         message: "Error updating contact status",
      });
   }
};

exports.deleteContactMessage = async (req, res) => {
   try {
      const { id } = req.params;

      const contact = await Contact.findByIdAndDelete(id);

      if (!contact) {
         return res.status(404).json({
            success: false,
            message: "Contact message not found",
         });
      }

      return res.status(200).json({
         success: true,
         message: "Contact message deleted successfully",
      });
   } catch (error) {
      console.log("Error deleting contact message:", error);
      return res.status(500).json({
         success: false,
         message: "Error deleting contact message",
      });
   }
};
