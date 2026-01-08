const { connection } = require("../../config/db");

const userquery = (req, res) => {
    try {
        // console.log("User query received:", { ...req.body });

        const qry = `INSERT INTO user_queries (name, country, email, phone, message) VALUES (?, ?, ?, ?, ?)`;
        const values = [
            req.body.name,
            req.body.country,
            req.body.email,
            req.body.phone,
            req.body.message
        ];

        connection.query(qry, values, (err, result) => {
            if (err) {
                console.error("❌ SQL Error:", err);
                return res.status(500).json({
                    success: false,
                    message: "Database error",
                    error: err
                });
            }
        });
          console.log("✅ Query inserted:");
            res.status(200).json({
                success: true,
                message: "Query successfully inserted"
            });

    } catch (err) {
        console.error("❌ Server Error:", err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
};


const getuserquery = async (req, res) => {
    try {
        const qry = `SELECT * FROM user_queries`;

        // Await the promise-based query
        const [results] = await connection.query(qry);

        console.log("✅ Queries fetched:", results.length);

        res.status(200).json({
            success: true,
            message: "Queries fetched successfully",
            data: results
        });

    } catch (err) {
        console.error("❌ Server Error:", err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
};


module.exports = { userquery, getuserquery };
