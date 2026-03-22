

import { UserModel } from "../../DB/models/user/user.model.js"

// 1 createUser
export const createUser =async(req,res,next)=>{
  
  try {
    const {name,email,password,role}=req.body
    const user = UserModel.build({
      name,email,password,role})
         await user.save()
  res.status(200).json({ message: `created successfuly` })

 
  } catch (error) {
    if(error.name=="SequelizeUniqueConstraintError"){
  res.status(404).json({ message: `email already exsists`})

    }
  res.status(404).json({ message: `faild`,error})

}}
// ---------------------------------------------------------
// 2) updateUser
export const updateUser =async(req,res,next)=>{
  try {
    const id = req.params.id
    
    const {name,email,password,role}=req.body
    const [user,createdOrNot]=await UserModel.upsert(
      {id,name,email,password,role},
      {validate:false}
    )
    
  res.status(200).json({ message:createdOrNot? "created successfuly":"updated " ,user})

 
  } catch (error) {
    
  res.status(404).json({ message: `faild`,error})

}}
// --------------------------------------------------
// 3)findUserByEmail
export const findUserByEmail =async(req,res,next)=>{
  try {
    const email = req.query.email
    const user = await UserModel.findOne({where:{email}})
    if(user){
    res.status(200).json({ message: "here is you",user})

    }
    res.status(200).json({ message: "no user found",user})

    
  } catch (error) {
    
  res.status(404).json({ message: `faild`,error})

}}
// ----------------------------------------
// 4 ) findUserId

export const findUserId =async(req,res,next)=>{
  try {
    const id = req.params.id
    const user = await UserModel.findByPk(id,{attributes: { exclude: ['role'] }})
    if(user){
    res.status(200).json({ message: "here is you",user})

    }
    res.status(200).json({ message: "no user found",user})

    
  } catch (error) {
    
  res.status(404).json({ message: `faild`,error})

}}