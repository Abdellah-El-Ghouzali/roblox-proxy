const express = require('express');
const axios = require('axios');
const app = express();

const PORT = process.env.PORT || 3000;

// This is the endpoint your Roblox game will call
app.get('/search', async (req, res) => {
    const keyword = req.query.keyword;
    
    if (!keyword) {
        return res.status(400).json({ error: "Please provide a keyword" });
    }

    try {
        // We make the request to Roblox ON BEHALF of your game
        const robloxApiUrl = `https://games.roblox.com/v1/games/list?keyword=${encodeURIComponent(keyword)}&maxRows=20`;
        
        const response = await axios.get(robloxApiUrl);
        
        // Send the data back to your Roblox game
        res.json(response.data);
        
    } catch (error) {
        console.error("Proxy Error:", error.message);
        res.status(500).json({ error: "Failed to fetch data from Roblox" });
    }
});

app.listen(PORT, () => {
    console.log(`Proxy server is running on port ${PORT}`);
});