const profileService = require('../services/profileService');


exports.createProfile = async (req, res) =>{
    const { name } = req.body;
    try {
        if (!name) {
          return res.status(400).json({
            status: "error",
            message: "Name is required"
          });
        }

        if (typeof name !== "string") {
          return res.status(422).json({
            status: "error",
            message: "Name must be a string"
          });
        }

        if (typeof name === "string" && name.trim() === "") {
          return res.status(400).json({
            status: "error",
            message: "Name cannot be empty"
          });
        }

        const result = await profileService.createProfile(name);

        return res.status(result.statusCode).json({
            status: "success",
            data: result.data,
            message: result.message
        });

    } catch (error) {
        
        if (error.type === "EXTERNAL") {
          return res.status(502).json({
            status: "error",
            message: error.message
          });
        }

        return res.status(500).json({
          status: "error",
          message: "Internal server error"
        });
    }

 }

//  Get All
exports.getAllProfiles = async (req, res) => {
  try {
    const filters = req.query;

   const result = await profileService.getAllProfiles(filters);
   
    return res.status(200).json({
      status: "success",
      count: result.length,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: error.message
    });
  }
};

exports.getProfileById = async (req, res) => {
  try {
    const { id } = req.params;

   const result = await profileService.getProfileById(id);

    if (!result) {
      return res.status(404).json({
        status: "error",
        message: "Profile not found"
      });
    }

    return res.status(200).json({
      status: "success",
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: error.message
    });
  }
};

exports.deleteProfile = async (req, res) => {
  try {
    const { id } = req.params;

   const result = await profileService.deleteProfile(id);

    if (!result) {
      return res.status(404).json({
        status: "error",
        message: "Profile not found"
      });
    }

    return res.status(204).send();

  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: error.message
    });
  }
};