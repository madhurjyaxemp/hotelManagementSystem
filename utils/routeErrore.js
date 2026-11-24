import express from "express";

export const errorHandeler = function (error, req, res, next) {
  return res.status(error.errorCode || 500).json({
    status: "error",
    message: error.message,
  });
};
