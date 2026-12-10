export const adminLogin = async (req, res) => {
  try {

    const { email, password } = req.body;

    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      return res.status(200).json({
        success: true,
        message: 'Admin Login Successfully'
      });
    }

    return res.status(401).json({
      success: false,
      message: 'Invalid Email or Password'
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};