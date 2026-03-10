const User = require("../models/user")

exports.createUser = async(req,res)=>{
 const user = await User.create(req.body)
 res.json(user)
}

exports.getAllUsers = async(req,res)=>{
 const {username} = req.query

 let filter={}

 if(username){
  filter.username={$regex:username,$options:"i"}
 }

 const users = await User.find(filter).populate("role")
 res.json(users)
}

exports.getUserById = async(req,res)=>{
 const user = await User.findById(req.params.id).populate("role")
 res.json(user)
}

exports.deleteUser = async(req,res)=>{
 const user = await User.findByIdAndUpdate(
  req.params.id,
  {status:false},
  {new:true}
 )
 res.json(user)
}

exports.enableUser = async(req,res)=>{
 const {email,username}=req.body

 const user = await User.findOneAndUpdate(
  {email,username},
  {status:true},
  {new:true}
 )

 res.json(user)
}

exports.disableUser = async(req,res)=>{
 const {email,username}=req.body

 const user = await User.findOneAndUpdate(
  {email,username},
  {status:false},
  {new:true}
 )

 res.json(user)
}

exports.getUsersByRole = async(req,res)=>{
 const users = await User.find({role:req.params.id})
 res.json(users)
}