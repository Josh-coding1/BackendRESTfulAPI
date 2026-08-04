const express = require("express");
const Member = require("../models/member.model.js");// define the model 'Member'
const router = express.Router(); 
//imports the methods from the member controller
const {getMembers, getMember, createMember, updateMember, deleteMember} = require('../controllers/member.controller.js');


router.get('/', getMember); //

//the route for the read method dictacted by id
//e.g http://localhost:3000/api/members/14 will get api with id 14 if it exists
router.get("/:id", getMember);


//calls the route for the create method
//http://localhost:3000/api/members/createMember 
router.post("/", createMember);

// calls the update method
//api/12 will update product with id 12
router.put("/:id", updateMember);

// delete a product
router.delete("/:id", deleteMember);




module.exports = router;