const Visitors = require("../models/Visitors");
const { v4: uuidv4 } = require("uuid");

exports.AddVisitors = async (req, res) => {
   try {
      let uid = req.body.userId || uuidv4();

      // const Visitor = await Visitors.create({iD:1,numberOfVisitors:0})

      const Visitor = await Visitors.findOne({ iD: 1 });
      if (!Visitor) {
         
      }

      if (!Visitor.ips.includes(uid)) {
         Visitor.ips.push(uid);
         Visitor.online.push(uid);
         Visitor.noOfVisitors += 1;
      } else if (!Visitor.online.includes(uid)) {
         Visitor.online.push(uid);
      }

      await Visitor.save();

      return res.status(200).json({
         success: true,
         message: "Visitors updated Successfully",
         data: Visitor,
         uuid: uid,
      });
   } catch (e) {
      // console.error(e);
      return res.status(500).json({ message: "Error in updating Visitor" });
   }
};

exports.removeOnline = async (req, res) => {
   try {
      const { userId } = req.body;
      if (!userId) {
         return res.status(400).json({ message: "uuid address not Found" });
      }

      const Visitor = await Visitors.findOne({ iD: 1 });
      if (!Visitor) {
         return res.status(404).json({ message: "Visitor record not found" });
      }

      if (Visitor.online.includes(userId)) {
         Visitor.online.pull(userId);
         await Visitor.save();
      }

      return res.status(200).json({
         success: true,
         message: "Online User Updated Successfully",
         data: Visitor,
         uuid: userId,
      });
   } catch (e) {
      // console.error(e);
      return res.status(500).json({ message: "Error in updating Online User" });
   }
};
