const TaskModel = require('../models/Task');
const asyncWrapper = require('../middlewares/async')

const getAllTasks = asyncWrapper(async (req, res) => {
    // try {
    const tasks = await TaskModel.find({});
    res.status(200).json({ tasks });
    // } catch (error) {
    //     res.status(500).json({ msg: error });
    // }
})
const getTask = asyncWrapper(async (req, res) => {
    // try {
    const { id: taskID } = req.params;
    const task = await TaskModel.findOne({ _id: taskID });
    if (!task) {
        return res.status(404).json({ message: `no task with id ${taskID}` });
    }
    res.status(200).json({ task });
    // } catch (error) {
    //     res.status(500).json({ msg: error });
    // }
})
const createTask = asyncWrapper(async (req, res) => {
    // try {
    const task = await TaskModel.create(req.body);
    res.status(201).json(task);

    // } catch (error) {
    //     res.status(500).json({ message: error.message })
    // }
})
const deleteTask = asyncWrapper(async (req, res) => {
    // res.send("delete task");
    // try {
    const { id: taskID } = req.params;
    const task = await TaskModel.findOneAndDelete({ _id: taskID });
    if (!task) {
        return res.status(404).json({ msg: `no task with id - ${taskID}` });
    }
    res.status(200).json({ task });
    // } catch (error) {
    //     res.status(404).json({ msg: error });
    // }
})


const updateTask = asyncWrapper(async (req, res) => {
    // try {
    const { id: taskID } = req.params;
    const task = await TaskModel.findOneAndUpdate({ _id: taskID }, req.body, {
        returnDocument: 'after', runValidators: true
    })
    if (!task) {
        res.status(404).json({ msg: `no task with id ${taskID}` });
    }
    res.status(200).json({ task });
    // } catch (error) {
    //     res.status(500).json({ msg: error });
    // }
})



module.exports = {
    getAllTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask
}