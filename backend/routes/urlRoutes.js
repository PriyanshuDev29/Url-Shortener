const router = require("express").Router();

const { shortenUrl, redirectUrl } = require("../controllers/urlControllers");

router.post("/shorten", shortenUrl);

module.exports = router;