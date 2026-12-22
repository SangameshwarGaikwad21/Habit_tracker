import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// TASK TYPE
export interface Task {
  _id: string;
  title: string;
  userId?: string;
  date: string;
  status: "pending" | "completed";
}

// API RESPONSE TYPE
interface ApiResponse<T> {
  success: boolean;
  message: string;
  task: T;
}

// TASK STATE
interface TaskState {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
}

const initialState: TaskState = {
  tasks: [],
  isLoading: false,
  error: null,
};

// COMMON API RESPONSE HANDLER
async function handleResponse<T>(
  response: Response
): Promise<ApiResponse<T>> {
  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Something went wrong");
  }

  return data as ApiResponse<T>;
}

// 1. FETCH ALL TASKS
export const fetchTasks = createAsyncThunk<
  Task[],
  void,
  { rejectValue: string }
>("task/fetchTasks", async (_, { rejectWithValue }) => {
  try {
    const response = await fetch("/api/tasks/show-task", {
      method: "GET",
      credentials: "include",
    });

    const data = await handleResponse<Task[]>(response);

    return data.task;
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Failed to fetch tasks"
    );
  }
});

// 2. CREATE TASK
export const createTask = createAsyncThunk<
  Task,
  string,
  { rejectValue: string }
>("task/createTask", async (title, { rejectWithValue }) => {
  try {
    const response = await fetch("/api/tasks/add-task", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ title }),
    });

    const data = await handleResponse<Task>(response);

    return data.task;
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Failed to create task"
    );
  }
});

// 3. UPDATE TASK TITLE OR STATUS
export const updateTask = createAsyncThunk<
  Task,
  {
    id: string;
    title?: string;
    status?: "pending" | "completed";
  },
  { rejectValue: string }
>(
  "task/updateTask",
  async ({ id, ...updates }, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(updates),
      });

      const data = await handleResponse<Task>(response);

      return data.task;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Failed to update task"
      );
    }
  }
);

// 4. DELETE TASK
export const deleteTask = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>("task/deleteTask", async (id, { rejectWithValue }) => {
  try {
    const response = await fetch(`/api/tasks/${id}`, {
      method: "DELETE",
      credentials: "include",
    });

    await handleResponse<Task>(response);

    return id;
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Failed to delete task"
    );
  }
});

// TASK SLICE
const taskSlice = createSlice({
  name: "task",
  initialState,

  reducers: {
    clearTasks: (state) => {
      state.tasks = [];
      state.error = null;
    },

    clearTaskError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // FETCH TASKS
      .addCase(fetchTasks.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.isLoading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Failed to fetch tasks";
      })

      // CREATE TASK
      .addCase(createTask.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.isLoading = false;
        state.tasks.unshift(action.payload);
      })
      .addCase(createTask.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Failed to create task";
      })

      // UPDATE TASK
      .addCase(updateTask.pending, (state) => {
        state.error = null;
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.tasks.findIndex(
          (task) => task._id === action.payload._id
        );

        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
      })
      .addCase(updateTask.rejected, (state, action) => {
        state.error = action.payload ?? "Failed to update task";
      })

      // DELETE TASK
      .addCase(deleteTask.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.isLoading = false;

        state.tasks = state.tasks.filter(
          (task) => task._id !== action.payload
        );
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Failed to delete task";
      });
  },
});

export const { clearTasks, clearTaskError } = taskSlice.actions;

export default taskSlice.reducer;
