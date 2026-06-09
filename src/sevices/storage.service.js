const cloudinary = require('cloudinary').v2

cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY , 
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const uploadFunction = async (buffer) => {
  try {
    const b64 = Buffer.from(buffer).toString("base64");
    const dataURL = "data:image/jpeg;base64," + b64;

    const result = await cloudinary.uploader.upload(dataURL);

    console.log('file uploded from here🥳.')
    console.log('plz check at cloudinary🥺🙏🏻.');
    
    return result.secure_url;
  } catch (error) {
    console.error("Upload failed:", error);
    
    
  }
}

module.exports = uploadFunction;