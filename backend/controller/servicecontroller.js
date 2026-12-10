import ServiceBooking from "../models/Bookservicemodel.js";



// post controlller


export const servicebooking = async (req,res)=>{
  try {
    const booking = await ServiceBooking.create(req.body);
    res.status(200).json({
      success:true,
      message:'Service booking successfully.',
      booking

    })
  } catch (error) {
    res.status(500).json({
      success:false,
      message:'server error'
    })
  }
}


// Get controller

export const getbooking = async (req,res)=>{
  try {
    const booking = await ServiceBooking.find();
    res.status(200).json({
      success:true,
      message: 'data fetched successfully..',
      booking
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'server error.'
    })
  }
}


// update service controller

export const updateservice = async(req,res)=>{
  try {
    const {id} = req.params;
    const update = await ServiceBooking.findByIdAndUpdate(
      id,
      req.body,
      {
        new:true,
        runValidator:true
      }
    )

    if(!update){
      return res.status(404).json({
        success:false,
        message:'Data not found.'
      })
    }

    res.status(200).json({
      success:true,
      message:'Data update successfully.',
      booking:update
    })
  } catch (error) {
    res.status(500).json({
      success:false,
      message:'server error..'
    })
  }
}


// Delete service controller


export const deleteservice = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedBooking = await ServiceBooking.findByIdAndDelete(id);

    if (!deletedBooking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Service booking deleted successfully",
      booking: deletedBooking
    });

  } catch (error) {
    console.error("Delete Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};