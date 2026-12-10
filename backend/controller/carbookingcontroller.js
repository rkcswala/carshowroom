import carbooking from '../models/carbookingmodel.js';

export const carBooking = async (req, res) => {
    try {
        const booking = await carbooking.create(req.body);

        res.status(201).json({
            success: true,
            message: 'Car booking successful',
            booking
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// carbooking detals get Api.........


export const getCarBookingDetails = async (req, res) => {
    try {
        const bookings = await carbooking.find();
        res.status(200).json({
            success: true,
            message: 'Car bookings retrieved successfully',
            bookings
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
  
// Edit details booking car......


export const editCarBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedBooking = await carbooking.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedBooking) {
      return res.status(404).json({
        success: false,
        message: 'Car booking not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Car booking updated successfully',
      booking: updatedBooking
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// delete controller


export const deleteCarBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedBooking = await carbooking.findByIdAndDelete(id);

    if (!deletedBooking) {
      return res.status(404).json({
        success: false,
        message: 'Car booking not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Car booking deleted successfully',
      booking: deletedBooking
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};