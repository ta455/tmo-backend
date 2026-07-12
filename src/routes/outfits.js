import express from "express";

const router = express.Router();

// outfit data — same content as your frontend outfits.js
// for now we hardcode a few, later this comes from a database
const outfits = [
    {
        id: "khmer-dress",
        name: "Khmer Traditional Dress",
        culture: "Cambodian",
        country: "Cambodia",
        occasion: "Ceremonial",
        description: "Worn during royal ceremonies and weddings.",
        tags: ["ceremonial", "female", "silk", "southeast-asia"],
    },
    {
        id: "kimono",
        name: "Kimono",
        culture: "Japanese",
        country: "Japan",
        occasion: "Traditional",
        description: "A traditional Japanese garment worn for special occasions.",
        tags: ["traditional", "female", "east-asia"],
    },
    {
        id: "hanbok",
        name: "Hanbok",
        culture: "Korean",
        country: "Korea",
        occasion: "Formal",
        description: "Traditional Korean clothing worn during celebrations.",
        tags: ["formal", "female", "east-asia"],
    },
];

// GET /api/outfits — return all outfits
router.get("/", (req, res) => {
    res.json(outfits);
});

// GET /api/outfits/:id — return one outfit by id
router.get("/:id", (req, res) => {
    const outfit = outfits.find((o) => o.id === req.params.id);

    if (!outfit) {
        return res.status(404).json({ error: "Outfit not found" });
    }

    res.json(outfit);
});

// GET /api/outfits?tag=ceremonial — filter by tag
router.get("/", (req, res) => {
    const { tag, culture } = req.query;
    let filtered = outfits;

    if (tag) {
        filtered = filtered.filter((o) => o.tags.includes(tag));
    }

    if (culture) {
        filtered = filtered.filter(
            (o) => o.culture.toLowerCase() === culture.toLowerCase()
        );
    }

    res.json(filtered);
});

export default router;