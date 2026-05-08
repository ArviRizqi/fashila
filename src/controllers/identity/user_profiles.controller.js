import {UserProfile} from "../../models/identity/user_profile.model.js";

export const getUserProfile = async (req, res) => {
    try {
        const user_id = req.user.id;
        const profile = await UserProfile
            .findOne({ user_id })
            .populate('user_id', 'username email phone role');
        if (!profile) {
            return res.status(404).json({ message: "User profile not found" });
        }
        res.json(profile);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateUserProfile = async (req, res) => {
  try {
    const user_id = req.user.id;
    const { full_name, profile_picture } = req.body;
    let profile = await UserProfile.findOne({ user_id });
    if (!profile) {
      profile = new UserProfile({ user_id, full_name, profile_picture });
    } else {
      profile.full_name = full_name || profile.full_name;
      profile.profile_picture = profile_picture || profile.profile_picture;
    }
    await profile.save();
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteUserProfile = async (req, res) => {
  try {
    const user_id = req.user.id;
    const profile = await UserProfile
        .findOne({ user_id })
        .populate('user_id', 'username email phone role');
    if (!profile) {
      return res.status(404).json({ message: "User profile not found" });
    }
    await profile.deleteOne();
    res.json({ message: "User profile deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};