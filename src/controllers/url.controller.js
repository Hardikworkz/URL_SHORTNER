const Url = require('../models/url.models.js')
const shortid = require("shortid");


exports.shortenUrl = async (req, res) => {
    const {originalUrl} = req.body;

    try {
        const urlPattern = /^(ftp|http|https):\/\/[^ "]+$/;
        if(!urlPattern) {
            return res.status(400).json({ message: "Invalid URL" });
        }

        let existing = await Url.findOne({originalUrl});
        if(existing) return res.json(existing);

        const shortCode = shortid.generate();
        const shortUrl = `${req.protocol}://${req.get("host")}/s/${shortCode}`;

        const newUrl = new Url({originalUrl, shortCode, shortUrl});
        await newUrl.save();
        res.status(200).json(newUrl);
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

exports.redirectUrl = async (req, res) => {
    const {shortCode} = req.params;
    try {
        const url = await Url.findOne({shortCode});
        if (!url) return res.status(404).json({ message: "URL not found" });

    return res.redirect(url.originalUrl);
    } catch (error) {
          res.status(500).json({ message: "Server error", error: error.message });
    }
}