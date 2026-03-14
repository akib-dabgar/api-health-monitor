const express = require("express");
const { body, param } = require("express-validator");
const endpointController = require("../controllers/endpointController");
const validate = require("../middlewares/validate");

const router = express.Router();

router.get("/", endpointController.getAll);

router.get(
  "/:id",
  param("id").isMongoId().withMessage("Invalid ID"),
  validate,
  endpointController.getById,
);

router.post(
  "/",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("url").trim().isURL().withMessage("Valid URL is required"),
  ],
  validate,
  endpointController.create,
);

router.put(
  "/:id",
  [
    param("id").isMongoId().withMessage("Invalid ID"),
    body("name").optional().trim().notEmpty(),
    body("url").optional().trim().isURL(),
  ],
  validate,
  endpointController.update,
);

router.delete(
  "/:id",
  param("id").isMongoId().withMessage("Invalid ID"),
  validate,
  endpointController.remove,
);

router.get(
  "/:id/logs",
  param("id").isMongoId().withMessage("Invalid ID"),
  validate,
  endpointController.getLogs,
);

router.get(
  "/:id/history",
  param("id").isMongoId().withMessage("Invalid ID"),
  validate,
  endpointController.getHistory,
);

module.exports = router;
