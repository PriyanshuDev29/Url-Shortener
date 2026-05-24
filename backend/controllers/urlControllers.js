const Url = require("../models/Url");
const { nanoid } = require("nanoid");
const validUrl = require("valid-url");

const shortenUrl = async (req, res) => {

    try {

        const { longUrl } = req.body;

        if (!validUrl.isUri(longUrl)) {
            return res.status(400).json({
                message: "Invalid URL"
            });
        }

        const existingUrl = await Url.findOne({ longUrl });

        if (existingUrl) {
            return res.json({
                shortUrl:
                    `http://localhost:5000/${existingUrl.shortCode}`
            });
        }

        const shortCode = nanoid(6);

        const newUrl = await Url.create({ shortCode, longUrl });

        res.json({ shortUrl: `http://localhost:5000/${shortCode}` });

    }

    catch (error) {

        res.status(500).json(error);

    }

};

const redirectUrl = async (req, res) => {

    try {

        const url = await Url.findOne({ shortCode: req.params.code });

        if (!url) {

            return res.status(404).json({ message: "Not found" });

        }

        url.clicks++;

        await url.save();

        res.redirect(url.longUrl);          // Redirect the user to the original long URL

    }

    catch (error) {

        res.status(500).json(error);

    }

};

module.exports = { shortenUrl, redirectUrl };