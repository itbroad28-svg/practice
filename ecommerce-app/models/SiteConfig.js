const mongoose = require("mongoose");

// singleton document — poori site ki header/footer/splash settings yahan store hoti hain
const siteConfigSchema = new mongoose.Schema(
  {
    // ---------- header ----------
    siteName: { type: String, default: "Apna Bazaar" },
    logoEmoji: { type: String, default: "🛍️" },
    logoImage: { type: String, default: "" }, // optional uploaded logo, overrides emoji
    topBarText: { type: String, default: "🚚 Free Delivery Rs. 2000+  •  💵 Cash on Delivery  •  🔄 Easy Return" },

    // ---------- splash screen ----------
    splashEnabled: { type: Boolean, default: true },
    splashProduct: { type: mongoose.Schema.Types.ObjectId, ref: "Product", default: null },
    splashTagline: { type: String, default: "Pakistan ki sab se tez online shopping" },
    splashDurationMs: { type: Number, default: 2600 },

    // ---------- footer ----------
    footerAbout: { type: String, default: "Apna Bazaar par milti hain best deals, fast delivery aur 100% original products." },
    footerPhone: { type: String, default: "+92 300 1234567" },
    footerEmail: { type: String, default: "support@apnabazaar.pk" },
    footerAddress: { type: String, default: "Karachi, Pakistan" },
    footerFacebook: { type: String, default: "" },
    footerInstagram: { type: String, default: "" },
    footerWhatsapp: { type: String, default: "" },
    copyrightText: { type: String, default: "Apna Bazaar — Sab kuch ek hi jagah." },
  },
  { timestamps: true }
);

module.exports = mongoose.model("SiteConfig", siteConfigSchema);
