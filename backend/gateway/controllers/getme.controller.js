

export const getme = async (req, res) => {

    try{
          

        return res.status(200).json({
            message: 'User data retrieved successfully',
            user: req.user,
        });
    }catch(err){
  return res.status(500).json({
        message: `Error in getme controller: ${err.message || err}`,
    });
    }

}