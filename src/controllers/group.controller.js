const Group = require('../models/group.model');

const getGroups = async (req, res) => {
  try {
    const groups = await Group.findAll({ order: [['created_at', 'DESC']] });
    res.json(groups);
  } catch (error) {
    console.error('getGroups error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

const createGroup = async (req, res) => {
  try {
    const group = await Group.create(req.body);
    res.status(201).json(group);
  } catch (error) {
    console.error('createGroup error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

const updateGroup = async (req, res) => {
  try {
    const group = await Group.findByPk(req.params.id);
    if (!group) return res.status(404).json({ message: 'Group not found', status: false });
    await group.update({ ...req.body });
    res.json(group);
  } catch (error) {
    console.error('updateGroup error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

const deleteGroup = async (req, res) => {
  try {
    const group = await Group.findByPk(req.params.id);
    if (!group) return res.status(404).json({ message: 'Group not found', status: false });
    await group.destroy();
    res.json({ success: true });
  } catch (error) {
    console.error('deleteGroup error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

const leaveGroup = async (req, res) => {
  try {
    const { userId } = req.body;
    const group = await Group.findByPk(req.params.id);
    if (!group) return res.status(404).json({ message: 'Group not found', status: false });

    const newMembers = group.memberIds.filter(m => m !== userId);
    if (newMembers.length === 0) {
      await group.destroy();
    } else {
      const newAdmins = group.adminIds.filter(a => a !== userId);
      await group.update({
        memberIds: newMembers,
        adminIds: newAdmins.length ? newAdmins : [newMembers[0]],
      });
    }
    res.json({ success: true });
  } catch (error) {
    console.error('leaveGroup error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

module.exports = { getGroups, createGroup, updateGroup, deleteGroup, leaveGroup };
