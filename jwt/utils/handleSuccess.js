const handleSuccess = (res, data, message = "success") => {
  return res.status(200).json({
    success: true,
    message,
    data,
  });
};

module.exports = { handleSuccess };
