import Router from "express"
import { authMiddleware } from "../middlewares/auth.middleware";
import { prismaClient } from "db/.client";


const websiteRouter = Router();

websiteRouter.post("/api/v1/website" , authMiddleware , async (req, res) => {
    
const userID = req.userID;
if (!userID) {
  return res.status(401).json({ error: "User ID not found" });
}

const { url } = req.body;

const data = await prismaClient.website.create({
    data : {
        userID,
        url
    }
})

res.status(200).json({
    id : data.id
})

})


websiteRouter.get("/api/v1/website/status" , authMiddleware , (req,res) => {

})


websiteRouter.get("/api/v1/website" , authMiddleware , (req,res) => {

})



websiteRouter.delete("/api/v1/website" , authMiddleware , (req,res) => {

})


export default websiteRouter