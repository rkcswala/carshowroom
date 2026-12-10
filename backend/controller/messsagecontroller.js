
import Message from "../models/messagemodel.js";

// POST message
export const messagepost = async (req, res) => {
  try {
    const newMessage = await Message.create(req.body);

    res.status(201).json({
      success: true,
      message: "Message posted successfully.",
      data: newMessage
    });

  } catch (error) {
    console.log("Message Post Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error."
    });
  }
};

// GET all messages
export const getmessage = async (req, res) => {
  try {
    const messages = await Message.find();

    if (!messages) {
      return res.status(404).json({
        success: false,
        message: "Data not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Data fetched successfully.",
      data: messages
    });

  } catch (error) {
    console.log("Get Message Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error."
    });
  }
};


// delete controller 



export const delmessage = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedMessage = await Message.findByIdAndDelete(id);

    if (!deletedMessage) {
      return res.status(404).json({
        success: false,
        message: "Message not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Message deleted successfully.",
      data: deletedMessage,
    });

  } catch (error) {
    console.error("Delete message error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error.",
    });
  }
};