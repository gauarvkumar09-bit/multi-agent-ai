import api from "../../utils/axios.js";

const getCurrentUser =async () => {
 
try{

const data= await api.get('/me')
return data.data.user ;

}catch(err){
  console.log("eer in geting user data",err)
    }


}

export default getCurrentUser