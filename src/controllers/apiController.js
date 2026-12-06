// YOU WRITE THIS FILE.
const messageModel = require("../models/messageModel");
// Follow the steps in the README (Part 2) to complete it.

// 1) Write an async function named getMessages(req, res).
async function getMessages(req, res) {

//    a) Read offset and limit from req.query.
//       Default offset to 0 and limit to 10 when they are missing.
    const offset = Number(req.query.offset ?? 0);
    let limit = Number(req.query.offset ?? 0);

//    b) If either one is not a whole number 0 or greater, respond with status 400 and:
//       { "error": "offset and limit must be whole numbers 0 or greater" }
    if (!Number.isInteger(offset) || !Number.isInteger(limit) || offset < 0 || limit < 0){
        return res.status(400).json({error: "offset and limit must be 0 or greater"});
    }

//    c) If limit is greater than 50, use 50.
    if (limit > 50) {
        limit = 50;
    }

//    d) Call messageModel.getMessages(offset, limit) and messageModel.countMessages().
    try {
        const messages = await messageModel.getMessages(offset, limit);
        const total = await messageModel.countMessages();
        const nextOffset = offset + messages.length;

//    e) Respond with JSON in this shape:
//       { "messages": [...], "nextOffset": ( the offset + number of messages returned), "hasMore": (true or false) }
//       e.g. {"messages":[{...},{...}],"nextOffset":35,"hasMore":true}
        res.json({
            messages,
            nextOffset,
            hasMore: nextOffset < total,
        });

//    EXTRA CREDIT: Also read order from req.query (default "oldest").
//       If it is not "oldest" or "newest", respond with status 400 and { "error": "order must be oldest or newest" }
//       Pass it to messageModel.getMessages(offset, limit, order).

//    f) If anything throws an error, respond with status 500 and { "error": "Could not load messages" }
    } catch(err) {
        console.error(err);
        res.status(500).json({error: "Couldn't load messages"});
    }
}

// 2) Export getMessages.
module.exports = { getMessages };
