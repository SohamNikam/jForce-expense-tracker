const pool = require('../utils/db.js');
const bcrypt = require('bcrypt');
const { generateToken } = require('../utils/jwt.js');

// Login 
exports.login = async (ctx) => {
  const { username, password } = ctx.request.body;

  console.log("login request body is: ", ctx.request.body)

  if (!username || !password) {
    ctx.status = 400;
    ctx.body = {
      success: false,
      message: 'Email and password required'
    };
    return;
  }

  try {
    const [rows] = await pool.query(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );
    if (rows.length === 0) {
      ctx.status = 401;
      ctx.body = {
        success: false,
        message: 'User not found'
      };
      return;
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      ctx.status = 401;
      ctx.body = {
        success: false,
        message: 'Invalid password'
      };
      return;
    }

    const token = generateToken(user);
    console.log("token is: ", token);
    ctx.cookies.set('token', token, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      maxAge: 60 * 60 * 1000 //1hour
    });

    ctx.body = {
      success: true,
      message: 'Login successful',
      user: {
        id: user.id,
        email: user.username,
        name: user.name
      }
    };

  } catch (error) {
    console.error(error);

    ctx.status = 500;
    ctx.body = {
      success: false,
      message: 'Internal server error'
    };
  }
};


exports.register = async (ctx) => {
  const { username, name, email, password } = ctx.request.body;
  
  console.log("Payload for signup: ", ctx.request.body);
  
  if (!username || !name || !email || !password) {
    ctx.status = 400;
    ctx.body = {
      success: false,
      message: 'All fields are required'
    };
    return;
  }

  try {
    const [existingUser] = await pool.query(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );

    if (existingUser.length > 0) {
      ctx.status = 409;
      ctx.body = {
        success: false,
        message: 'User already exists'
      };
      return;
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const [result] = await pool.query(
      'INSERT INTO users (username, name, email, password) VALUES (?, ?, ?, ?)',
      [username, name, email, hashedPassword]
    );
    
    ctx.body = {
      success: true,
      message: 'User registered successfully',
      userId: result.insertId
    };
    
  } catch (error) {
    console.error(error);
    
    ctx.status = 500;
    ctx.body = {
      success: false,
      message: 'Internal server error'
    };
  }
};

// Add Expense
exports.addExpense = async (ctx) => {
  const { expenseName, amount, date, description } = ctx.request.body;
  const username = ctx.state.user?.username; 

  console.log("Add expense request body: ", ctx.request.body);
  console.log("Add expense username: ", username);
  // console.log("Add expense user: ", ctx.user);

  if (!expenseName || !amount || !date || !username) {
    ctx.status = 400;
    ctx.body = {
      success: false,
      message: 'Expense name, amount, date, and user context are required'
    };
    return;
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO expenses (username, expenseName, amount, date, description) VALUES (?, ?, ?, ?, ?)',
      [username, expenseName, amount, date, description || null]
    );

    ctx.status = 201;
    ctx.body = {
      success: true,
      message: 'Expense added successfully',
      expenseId: result.insertId
    };

  } catch (error) {
    console.error(error);

    ctx.status = 500;
    ctx.body = {
      success: false,
      message: 'Internal server error'
    };
  }
};

// Update Expense
exports.updateExpense = async (ctx) => {
  const { expenseId } = ctx.params; 
  const { expenseName, amount, date, description } = ctx.request.body;
  const username = ctx.state.user?.username;
  // const username = "sohamnikam";

  console.log(`Update expense ${expenseId} payload: `, ctx.request.body);

  if (!username) {
    ctx.status = 401;
    ctx.body = {
      success: false,
      message: 'Unauthorized access'
    };
    return;
  }

  if (!expenseId || !expenseName || !amount || !date) {
    ctx.status = 400;
    ctx.body = {
      success: false,
      message: 'Expense ID, name, amount, and date are required'
    };
    return;
  }

  try {
    const [result] = await pool.query(
      `UPDATE expenses 
       SET expenseName = ?, amount = ?, date = ?, description = ? 
       WHERE expenseId = ? AND username = ?`,
      [expenseName, amount, date, description || null, Number(expenseId), username]
    );

    console.log("Result is: ", result);
    if (result.affectedRows === 0) {
      ctx.status = 404;
      ctx.body = {
        success: false,
        message: 'Expense not found or unauthorized'
      };
      return;
    }

    ctx.body = {
      success: true,
      message: 'Expense updated successfully'
    };

  } catch (error) {
    console.error('Update expense error:', error);

    ctx.status = 500;
    ctx.body = {
      success: false,
      message: 'Internal server error'
    };
  }
};

// Get All Expense
exports.getAllExpense = async (ctx) => {
  // Read username safely from ctx.state.user attached by auth middleware
  const username = ctx.state.user?.username;

  if (!username) {
    ctx.status = 401;
    ctx.body = {
      success: false,
      message: 'Unauthorized access'
    };
    return;
  }

  try {
    const [rows] = await pool.query(
      'SELECT expenseId, expenseName, amount, date, description, created_at FROM expenses WHERE username = ? ORDER BY date DESC',
      [username]
    );

    ctx.body = {
      success: true,
      expenses: rows
    };

  } catch (error) {
    console.error('Database query error:', error);

    ctx.status = 500;
    ctx.body = {
      success: false,
      message: 'Internal server error'
    };
  }
};
