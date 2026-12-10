import cars from '../models/Addcarmodel.js';

export const addCar = async (req, res) => {
  try {
    const newCar = await cars.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Car added successfully',
      car: newCar
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};


// added car details get 


export const getAddcardetails = async (req, res) => {
  try {
    const addcardetails = await cars.find();
    res.status(200).json({
      success: true,
      message: 'Details fetched successfully',
      addcardetails
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'server error',
    })
  }
}


// updatecardetails controller

export const updatecars = async (req, res) => {
  try {
    const { id } = req.params;
    const update = await cars.findByIdAndUpdate(id, req.body,
      {
        new: true,
        runValidators: true
      })

      if(!update){
        return res.status(404).json({
          success:false,
          message:'data not found'
        })
      }

      res.status(200).json({
        success:true,
        message:'Update successfully.',
        booking:update
      })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'server error..'
    })
  }
}


// deletecar details controller

export const deletecars = async(req,res)=>{
  try {
    const {id} = req.params;
    const delcars = await cars.findByIdAndDelete(id);
    if(!delcars){
      return res.status(404).json({
        success:false,
        message:'data not found',

      })
    }

    res.status(200).json({
      success:true,
      message:'Data delete successfully.',
      booking:delcars
    })
  } catch (error) {
    res.status(500).json({
      success:false,
      message:'server error,error.massage'
    })
  }
}