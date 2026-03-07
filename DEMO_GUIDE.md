# Demo Guide - Real Estate CRM App

## 🎬 Complete Feature Walkthrough

Follow this guide to test all features of the application.

---

## 1️⃣ Login Screen

### Test Cases:

**Valid Login:**
1. Enter email: `test@example.com`
2. Enter OTP: `1234`
3. Click "Login"
4. ✅ Should navigate to Leads List

**Invalid Email:**
1. Enter email: `invalid-email`
2. Enter OTP: `1234`
3. Click "Login"
4. ❌ Should show "Invalid email format" error

**Invalid OTP:**
1. Enter email: `test@example.com`
2. Enter OTP: `5678`
3. Click "Login"
4. ❌ Should show "Invalid OTP" error

**Empty Fields:**
1. Leave fields empty
2. Click "Login"
3. ❌ Should show validation errors

---

## 2️⃣ Leads List Screen

### Initial View:
- Should display 20 leads
- Each card shows: ID, Name, Project, Status, Date, Source
- Floating + button in bottom right

### Test Search:
1. Type "Ahmed" in search box
2. Click search button (🔍)
3. ✅ Should show leads with "Ahmed" in name

4. Type "501234567" in search box
5. Click search button
6. ✅ Should show leads with matching mobile number

7. Clear search and search again
8. ✅ Should show all leads

### Test Filter:
1. Click status dropdown
2. Select "New"
3. ✅ Should show only leads with "New" status

4. Select "Hot"
5. ✅ Should show only leads with "Hot" status

6. Select "All Statuses"
7. ✅ Should show all leads

### Test Sort:
1. Click "↓ Date" button
2. ✅ Should sort by date descending (newest first)

3. Click "↑ Date" button
4. ✅ Should sort by date ascending (oldest first)

### Test Pull to Refresh:
1. Pull down on the list
2. ✅ Should show refresh indicator
3. ✅ Should reload data

### Test Pagination:
1. Scroll to bottom of list
2. ✅ Should show loading indicator
3. ✅ Should load more leads (if available)

### Test Navigation:
1. Tap any lead card
2. ✅ Should navigate to Lead Detail screen

---

## 3️⃣ Lead Detail Screen

### View Information:
- Should display all lead details
- Contact information
- Project details
- Agent information
- Timeline
- Current status
- Comments

### Test Status Update:
1. Click on status dropdown
2. Select a different status (e.g., "Contacted")
3. ✅ Should show success message
4. ✅ Status badge should update

### Test Add Comment:
1. Type a comment in the text input
2. Click "Add Comment" button
3. ✅ Should show success message
4. ✅ Comment should appear above input

### Test Quick Actions:

**Call:**
1. Click "📞 Call" button
2. ✅ Should open phone dialer with number

**WhatsApp:**
1. Click "💬 WhatsApp" button
2. ✅ Should open WhatsApp (if installed)

**Email:**
1. Click "✉️ Email" button
2. ✅ Should open email client (if email exists)
3. ❌ Should be disabled if no email

### Test Navigation:
1. Click back button
2. ✅ Should return to Leads List

---

## 4️⃣ Add Lead Screen

### Access Screen:
1. From Leads List, click + button
2. ✅ Should navigate to Add Lead screen

### Test Validation:

**Empty Form:**
1. Click "Create Lead" without filling fields
2. ❌ Should show validation errors for required fields

**Invalid Name:**
1. Enter name: "A" (1 character)
2. ❌ Should show "Name must be at least 2 characters"

**Invalid Mobile:**
1. Enter mobile: "123" (too short)
2. ❌ Should show "Mobile number must be 10-12 digits"

3. Enter mobile: "12345678901234" (too long)
4. ❌ Should show validation error

**Invalid Email:**
1. Enter email: "invalid-email"
2. ❌ Should show "Invalid email format"

**Valid Email (Optional):**
1. Leave email empty
2. ✅ Should be allowed (optional field)

### Test Dropdowns:

**Project:**
1. Click "Project" dropdown
2. ✅ Should show list of 5 projects
3. Select "Marina Heights - Emaar Properties"
4. ✅ Should update selection

**Source:**
1. Click "Source" dropdown
2. ✅ Should show: Google, Facebook, Instagram, Referral, Direct
3. Select "Google"
4. ✅ Should update selection

**Assign To:**
1. Click "Assign To" dropdown
2. ✅ Should show list of 3 agents
3. Select "Sarah Johnson"
4. ✅ Should update selection

### Test Create Lead:

**Valid Form:**
1. Fill all required fields:
   - Name: "John Doe"
   - Dial Code: "+971"
   - Mobile: "501234567"
   - Email: "john@example.com" (optional)
   - Project: Select any
   - Source: Select any
   - Assign To: Select any
2. Click "Create Lead"
3. ✅ Should show success message
4. ✅ Should navigate back to Leads List
5. ✅ New lead should appear at top of list

### Test Cancel:
1. Fill some fields
2. Click "Cancel" button
3. ✅ Should navigate back without saving

---

## 5️⃣ Logout

1. From Leads List, click "Logout" button
2. ✅ Should return to Login screen
3. ✅ Should clear authentication

---

## 🧪 Edge Cases to Test

### Network Simulation:
- All API calls have simulated delays
- Loading indicators should appear during operations

### Empty States:
1. Search for non-existent lead
2. ✅ Should show "No leads found"

### Long Text:
1. Add a very long comment
2. ✅ Should handle gracefully

### Special Characters:
1. Try entering special characters in search
2. ✅ Should handle without crashing

### Rapid Clicks:
1. Click buttons rapidly
2. ✅ Should prevent duplicate actions (loading states)

---

## 📊 Sample Data to Use

### For Testing Search:
- "Ahmed" - Should find Ahmed Al Mansouri, Ahmed Hassan
- "Maria" - Should find Maria Santos
- "501234567" - Should find specific mobile number

### For Testing Filters:
- New: 3 leads
- Contacted: 3 leads
- Qualified: 2 leads
- Meeting Scheduled: 2 leads
- Meeting Done: 2 leads
- Hot: 3 leads
- Booking Done: 2 leads

### For Creating New Lead:
```
Name: Test User
Dial Code: +971
Mobile: 501234999
Email: test@example.com
Project: Marina Heights
Source: Google
Assign To: Sarah Johnson
```

---

## ✅ Expected Behavior Summary

### Performance:
- Smooth scrolling
- No lag or stuttering
- Quick response to user actions

### UI/UX:
- Consistent styling
- Clear visual feedback
- Intuitive navigation
- Proper loading states
- Meaningful error messages

### Functionality:
- All features work as expected
- Data persists during session
- Validation prevents invalid data
- Navigation flows correctly

---

## 🎥 Recording Demo

When recording a demo video:

1. **Start with Login** (10 seconds)
   - Show login screen
   - Enter credentials
   - Successful login

2. **Show Leads List** (20 seconds)
   - Scroll through leads
   - Demonstrate search
   - Show filter
   - Show sort

3. **View Lead Details** (15 seconds)
   - Tap a lead
   - Show all information
   - Update status
   - Add comment

4. **Quick Actions** (10 seconds)
   - Demonstrate Call button
   - Show WhatsApp button
   - Show Email button

5. **Add New Lead** (20 seconds)
   - Click + button
   - Fill form
   - Show validation
   - Create lead
   - Show in list

6. **Logout** (5 seconds)
   - Click logout
   - Return to login

**Total Demo Time: ~90 seconds**

---

## 📝 Testing Checklist

- [ ] Login with valid credentials
- [ ] Login with invalid credentials
- [ ] View leads list
- [ ] Search leads
- [ ] Filter by status
- [ ] Sort by date
- [ ] Pull to refresh
- [ ] Pagination/infinite scroll
- [ ] View lead details
- [ ] Update lead status
- [ ] Add comment
- [ ] Call action
- [ ] WhatsApp action
- [ ] Email action
- [ ] Add new lead (valid)
- [ ] Add new lead (invalid)
- [ ] Form validation
- [ ] Cancel add lead
- [ ] Logout
- [ ] Navigation flow

---

## 🎯 Success Criteria

✅ All features work without crashes
✅ Validation prevents invalid data
✅ Loading states appear appropriately
✅ Error messages are clear and helpful
✅ Navigation is smooth and intuitive
✅ UI is responsive and polished
✅ Data updates correctly

---

**Happy Testing! 🚀**
