const express = require('express');
const user = require('../models/user');
const router = express.Router;

exports.createUSer = async (req, res) => {
    try {
        const member = await User.create(req.body);
        res.status(201).json(member);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getUsers = async (req, res) => {
    const products = await User.find().sort({ createdAt: -1 });
    res.json(products);
};

exports.getUser = async (req, res) => {
    const p = await User.findById(req.params.id);
    if (!p)
        return res.status(404).json({ message: 'Not found' });
    res.json(p);
};

exports.updateUser = async (req, res) => {
    const member = await User.findByIdAndUpdate(req.params.id, req.body, {new: true});
    res.json(member);
};

exports.deleteUSer = async (req, res) => {
    await user.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
};