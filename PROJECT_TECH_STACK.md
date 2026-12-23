# SkillCrafters EdTech Project

## 1. Project Overview

SkillCrafters is a MERN-stack EdTech platform that allows students to discover and purchase coding courses and allows instructors to create, manage, and publish courses.

The project uses:

- React for the frontend
- Tailwind CSS for styling
- Redux Toolkit for application state
- Node.js and Express for the backend
- MongoDB and Mongoose for data storage
- Cloudinary for images and videos
- Razorpay for payments
- Nodemailer for email delivery

The overall architecture is:

```text
React Frontend
      |
      | Axios REST API Requests
      v
Node.js + Express Backend
      |
      |---- MongoDB / Mongoose
      |---- Cloudinary
      |---- Razorpay
      |---- Nodemailer SMTP
```

---

# 2. Frontend

## 2.1 Frontend Technologies

### React 18

The frontend is built using React 18 with functional components and Hooks. React is used for:

- Creating reusable components
- Rendering pages
- Handling user interactions
- Managing component state
- Rendering dynamic course, user, and dashboard data
- Conditional rendering

The frontend entry point is `src/index.jsx`.

### ReactDOM

ReactDOM is used to mount the React application inside the root element in the root `index.html`.

```jsx
ReactDOM.createRoot(document.getElementById("root"))
```

### Vite

The project uses Vite and `@vitejs/plugin-react` for:

- Development server
- Production builds
- JavaScript compilation
- JSX support
- Fast development updates
- Vitest for frontend tests

Node.js 20.17 or newer is required. The development server runs on port 3000.
The available scripts are:

```bash
npm start
npm run build
npm test
npm run preview
npm run dev
npm run server
```

Frontend environment variables use Vite's `VITE_` prefix.

---

## 2.2 Frontend Folder Structure

```text
src/
├── App.jsx
├── index.jsx
├── assets/
├── components/
├── data/
├── hooks/
├── pages/
├── reducer/
├── services/
├── slices/
└── utils/
```

### `pages`

Contains top-level route screens such as:

- Home
- About
- Contact
- Login
- Signup
- Forgot password
- Verify email
- Update password
- Course catalog
- Course details
- Dashboard
- View course
- Error page

### `components`

Contains reusable components divided into common components and feature areas such as authentication, dashboard, catalog, homepage, courses, contact, and course video viewing.

### `services`

Contains Axios API communication and operation functions.

### `slices`

Contains Redux Toolkit state slices.

### `reducer`

Contains the combined Redux root reducer.

### `hooks`

Contains reusable custom Hooks.

### `assets`

Contains images, logos, icons, timeline assets, and the home banner video.

---

## 2.3 React Router DOM

React Router DOM 6 is used for frontend routing.

The route configuration is in `src/App.jsx`.

The application includes:

- Public routes
- Private routes
- Nested dashboard routes
- Student-only routes
- Instructor-only routes
- Dynamic course routes
- Dynamic section and subsection routes
- 404 error handling

Examples of routes:

```text
/dashboard/my-profile
/dashboard/enrolled-courses
/dashboard/add-course
/dashboard/edit-course/:courseId
/courses/:courseId
/catalog/:catalogName
/view-course/:courseId/section/:sectionId/sub-section/:subSectionId
```

Router features used include:

- `<Routes>`
- `<Route>`
- `<Outlet>`
- `useNavigate`
- `useLocation`
- `useParams`
- `NavLink`
- `matchPath`

The project also uses `OpenRoute` and `PrivateRoute` components to control access.

---

## 2.4 Redux Toolkit

Redux Toolkit manages global application state.

The root reducer combines five slices:

| Slice | Purpose |
|---|---|
| `authSlice` | Authentication token and loading state |
| `profileSlice` | Logged-in user information |
| `courseSlice` | Active course and payment loading state |
| `cartSlice` | Shopping cart items |
| `viewCourseSlice` | Course sections and completed lectures |

Redux provides a centralized location for user, course, cart, authentication, and video-learning state.

React Redux Hooks used include:

- `useSelector`
- `useDispatch`

The Redux store is created with `configureStore` and provided through the `<Provider>` component.

---

## 2.5 Tailwind CSS

Tailwind CSS is the primary frontend styling framework.

It is used for:

- Responsive layouts
- Flexbox and grid layouts
- Custom color themes
- Typography
- Buttons
- Cards
- Forms
- Hover effects
- Animations
- Transitions
- Mobile and desktop layouts

The Tailwind configuration defines custom:

- Font families
- Rich-black colors
- Blue colors
- Caribbean-green colors
- Yellow and pink colors
- Pure-grey colors
- Maximum content widths

Custom global CSS is also maintained in `src/App.css`.

---

## 2.6 Axios API Communication

Axios is used to communicate with the backend REST API.

The shared connector is in `src/services/apiConnector.js`.

It supports:

- HTTP methods
- Request URLs
- Request bodies
- Query parameters
- Authorization headers
- Bearer JWT tokens
- Multipart form uploads

The frontend API base URL is:

```env
VITE_BASE_URL
```

API operations are organized inside `src/services/operations/` for:

- Authentication
- Profiles
- Courses
- Payments
- Settings
- Catalog data
- Course progress
- Instructor data

---

# 3. Frontend Libraries

| Library | Purpose |
|---|---|
| `react-router-dom` | Page routing and protected navigation |
| `@reduxjs/toolkit` | Redux store and slices |
| `react-redux` | React and Redux integration |
| `axios` | Backend API communication |
| `react-hook-form` | Forms and validation |
| `react-hot-toast` | Success, error, and loading notifications |
| `react-icons` | Interface icons |
| `swiper` | Course and review sliders |
| `react-dropzone` | Drag-and-drop file uploads |
| `react-otp-input` | Six-digit OTP input |
| `react-rating-stars-component` | Course and review star ratings |
| `react-markdown` | Rendering Markdown content |
| `video-react` | Course video playback |
| `chart.js` | Instructor dashboard charts |
| `react-chartjs-2` | React Chart.js wrapper |
| `@ramonak/react-progress-bar` | Course progress bars |
| `react-super-responsive-table` | Responsive instructor course tables |
| `copy-to-clipboard` | Copying course URLs |
| `react-type-animation` | Homepage text animations |
| `concurrently` | Running frontend and backend together |

---

# 4. Frontend Features

## 4.1 Authentication

The frontend implements:

- Account signup
- Login
- Logout
- Email OTP verification
- Forgot password
- Reset password
- Password updates
- JWT token storage
- Automatic user-details loading
- Role-based interface rendering

Authentication operations are maintained in `src/services/operations/authAPI.js`.

The JWT is stored in local storage and sent to the backend using the `Authorization: Bearer <token>` header.

---

## 4.2 React Hook Form

`react-hook-form` is used in:

- Signup
- Login
- Contact form
- Profile settings
- Password updates
- Course information
- Section and subsection forms
- Publishing course forms
- Course review form

It handles:

- Field registration
- Validation
- Submission
- Form state
- Default values
- Error messages

---

## 4.3 React Hot Toast

React Hot Toast displays:

- Loading notifications
- Success messages
- Error messages
- Login feedback
- Signup feedback
- Password feedback
- Payment feedback
- Course creation feedback
- Lecture completion feedback

The `<Toaster />` component is initialized at the application root.

---

## 4.4 Course Catalog

Students can:

- Browse published courses
- Filter courses by category
- View course cards
- Read course descriptions
- View course ratings
- View course prices
- Add courses to the cart
- Purchase courses

The catalog uses course-slider components built with Swiper.

---

## 4.5 Student Dashboard

Students can:

- View their profile
- Update profile details
- Upload a profile picture
- Change passwords
- Delete their account
- View enrolled courses
- View course progress
- Watch course lectures
- Mark lectures complete
- Submit course reviews
- View and update the cart

---

## 4.6 Instructor Dashboard

Instructors can:

- View their courses
- Create courses
- Edit courses
- Publish courses
- Delete courses
- Add course sections
- Add, edit, and delete subsections
- Upload videos
- View total enrolled students
- View course income
- Switch between student and income pie charts

Chart.js and React Chart.js 2 render the dashboard charts.

---

## 4.7 Swiper

Swiper is used for:

- Home-page review slider
- Course sliders
- Responsive card layouts
- Pagination
- Free-mode scrolling
- Autoplay

---

## 4.8 React Dropzone

React Dropzone is used for:

- Drag-and-drop profile picture upload
- Course thumbnail upload
- Lecture video upload
- Thumbnail replacement
- Video replacement

Uploaded files are sent to the backend using `multipart/form-data`.

---

## 4.9 OTP Verification

React OTP Input provides the frontend interface for six-digit email verification.

The signup flow is:

1. User enters signup details.
2. Frontend requests an OTP.
3. Backend generates and emails the OTP.
4. User enters the OTP.
5. Frontend sends the OTP with signup details.
6. Backend validates the OTP.
7. The user account is created.

---

## 4.10 Video Learning

The application uses `video-react` for course playback.

Features include:

- Responsive 16:9 player
- Big play button
- Next lecture navigation
- Previous lecture navigation
- Rewatch option
- Video-ended detection
- Mark-as-completed action

Lecture completion is stored by the backend, allowing students to resume and track progress.

---

# 5. Payment Integration

## 5.1 Frontend Payment Flow

The frontend uses the Razorpay Checkout SDK.

The payment module is in `src/services/operations/studentFeaturesAPI.js`.

The SDK is loaded dynamically:

```text
https://checkout.razorpay.com/v1/checkout.js
```

The frontend payment flow is:

1. Student selects courses.
2. Frontend requests a Razorpay order from the backend.
3. Razorpay Checkout opens.
4. Student completes payment.
5. Razorpay returns:
   - Order ID
   - Payment ID
   - Payment signature
6. Frontend sends these values to the backend.
7. Backend verifies payment.
8. Student is enrolled.
9. Backend sends payment and enrollment emails.
10. Student is redirected to enrolled courses.

Required frontend variable:

```env
VITE_RAZORPAY_KEY
```

---

# 6. Backend

## 6.1 Backend Technologies

The backend is built with Node.js and Express.js.

The server entry point is `server/index.js`.

Express is used to:

- Start the HTTP server
- Parse JSON requests
- Parse cookies
- Parse multipart uploads
- Configure CORS
- Define REST API routes
- Return JSON responses

The default server port is `4000`.

The backend exposes:

| API Base | Purpose |
|---|---|
| `/api/v1/auth` | Authentication and password reset |
| `/api/v1/profile` | Profiles and instructor dashboard |
| `/api/v1/course` | Courses, categories, and ratings |
| `/api/v1/payment` | Razorpay payments |
| `/api/v1/reach` | Contact form |

---

## 6.2 Backend Dependencies

| Dependency | Purpose |
|---|---|
| `express` | REST API server |
| `mongoose` | MongoDB object modeling |
| `bcrypt` | Password hashing |
| `bcryptjs` | Alternative bcrypt package |
| `jsonwebtoken` | JWT authentication |
| `cookie-parser` | Cookie parsing |
| `cors` | Cross-origin frontend communication |
| `dotenv` | Environment variables |
| `express-fileupload` | Multipart file uploads |
| `nodemailer` | SMTP email delivery |
| `otp-generator` | OTP generation |
| `razorpay` | Payment processing |
| `cloudinary` | Media storage |
| `crypto-random-string` | Random string generation |
| `node-schedule` | Scheduling support |
| `nodemon` | Automatic backend restart |

---

# 7. MongoDB and Mongoose

MongoDB is the database used for persistent application data.

Mongoose is used for:

- Defining schemas
- Creating models
- Enforcing required fields
- CRUD operations
- Populating referenced documents
- Defining relationships
- Timestamp tracking

The database connection is in `server/config/database.js`.

Required variable:

```env
MONGODB_URL
```

---

## 7.1 Database Models

| Model | Data Stored |
|---|---|
| `User` | Name, email, password, role, courses, profile, token, profile image |
| `Profile` | Gender, date of birth, about, contact number |
| `Course` | Name, description, instructor, price, thumbnail, category, content |
| `Section` | Course section title and subsections |
| `Subsection` | Lecture title, description, video URL, duration |
| `Category` | Course category and associated courses |
| `RatingAndReview` | Course rating and review |
| `CourseProgress` | Completed lectures for a student and course |
| `OTP` | Email, OTP, creation timestamp, expiry |

Mongoose `ObjectId` references connect users, courses, sections, subsections, profiles, categories, ratings, and progress records.

---

# 8. Authentication and Authorization

## 8.1 Password Security

Passwords are encrypted using bcrypt before being saved.

The signup and password-change processes use ten salt rounds.

## 8.2 JWT Authentication

JSON Web Tokens are generated after successful login.

The token contains:

- User email
- User ID
- Account role

The token expires after 24 hours.

Required variable:

```env
JWT_SECRET
```

The frontend may send the token through:

- The request body
- An HTTP-only cookie
- `Authorization: Bearer <token>`

---

## 8.3 Role-Based Authorization

The backend defines three account types:

- Student
- Instructor
- Admin

Protected middleware functions include:

- `auth`
- `isStudent`
- `isInstructor`
- `isAdmin`

Examples:

- Only instructors can create courses.
- Only instructors can edit instructor-owned courses.
- Only students can purchase courses.
- Only students can mark lectures complete.
- Only instructors can access instructor-dashboard APIs.

---

# 9. OTP Email Verification

The OTP system uses `otp-generator`, MongoDB, and Nodemailer.

Flow:

1. Backend generates a six-digit OTP.
2. OTP is saved in MongoDB.
3. OTP document automatically expires after five minutes.
4. A Mongoose save hook sends the verification email.
5. User enters the OTP in the frontend.
6. Backend compares it with the latest OTP saved for the email.
7. Account registration continues if the OTP matches.

---

# 10. Password Reset

Forgot-password functionality uses Node.js `crypto`.

Flow:

1. User submits an email.
2. Backend verifies that the account exists.
3. Backend creates a 20-byte random reset token.
4. Token and expiry are stored on the user.
5. Token expires after one hour.
6. Nodemailer sends the reset URL.
7. User submits a new password.
8. Backend validates the token and expiration.
9. Password is hashed and saved.

The reset URL currently points to:

```text
https://skillcrafters.vercel.app/update-password/<token>
```

---

# 11. Cloudinary Integration

## 11.1 Cloudinary Purpose

Cloudinary is used for:

- Course thumbnails
- Course videos
- Profile pictures
- Replaced course thumbnails
- Replaced lecture videos

Cloudinary configuration is in `server/config/cloudinary.js`.

Required variables:

```env
CLOUD_NAME
API_KEY
API_SECRET
FOLDER_NAME
```

The uploader is in `server/utils/imageUploader.js`.

It supports:

- Temporary uploaded files
- Automatic resource type detection
- Optional image height
- Optional image quality
- Cloudinary folders
- Secure URLs
- Video-duration metadata

---

## 11.2 File Upload Processing

`express-fileupload` handles multipart uploads.

It is configured to use temporary files:

```text
useTempFiles: true
tempFileDir: /tmp/
```

The upload process is:

1. Frontend sends a multipart file.
2. Express File Upload receives it.
3. File is stored temporarily.
4. Backend sends it to Cloudinary.
5. Cloudinary returns a secure URL.
6. Backend saves the URL in MongoDB.

---

# 12. Razorpay Integration

## 12.1 Razorpay Configuration

Razorpay is initialized in `server/config/razorpay.js`.

Required variables:

```env
RAZORPAY_KEY
RAZORPAY_SECRET
VITE_RAZORPAY_KEY
```

---

## 12.2 Order Creation

The backend:

1. Receives the selected course IDs.
2. Verifies every course.
3. Checks duplicate enrollment.
4. Calculates the total price.
5. Converts the price to paise.
6. Creates an INR Razorpay order.
7. Returns the order to the frontend.

Razorpay amounts are stored as:

```text
Course price in INR × 100
```

---

## 12.3 Payment Verification

Razorpay returns:

- `razorpay_order_id`
- `razorpay_payment_id`
- `razorpay_signature`

The backend:

1. Combines order ID and payment ID.
2. Generates an HMAC SHA-256 signature using `RAZORPAY_SECRET`.
3. Compares it with Razorpay's returned signature.
4. Rejects payment if values do not match.
5. Enrolls the student if validation succeeds.

---

## 12.4 Enrollment After Payment

After successful payment:

1. Course `studentsEnroled` list is updated.
2. User `courses` list is updated.
3. A `CourseProgress` record is created.
4. Course progress reference is added to the user.
5. Enrollment email is sent.
6. Payment confirmation email is sent.

---

# 13. Nodemailer Email Service

Nodemailer sends application emails through SMTP.

The mail helper is in `server/utils/mailSender.js`.

Required variables:

```env
MAIL_HOST
MAIL_USER
MAIL_PASS
```

Emails sent include:

- OTP verification
- Password reset
- Password update confirmation
- Contact form response
- Course enrollment confirmation
- Payment success confirmation

Email templates are stored in `server/mail/templates/`.

The templates include:

- Email verification template
- Password update template
- Course enrollment template
- Payment success template
- Contact form response template

---

# 14. Contact Form

The contact API accepts:

- First name
- Last name
- Email
- Phone number
- Country code
- Message

The backend uses Nodemailer to send a contact response email.

The frontend calls:

```text
/api/v1/reach/contact
```

---

# 15. Course Management Flow

## Course Creation

1. Instructor creates a course.
2. Thumbnail is uploaded to Cloudinary.
3. Course is saved in MongoDB.
4. Course is linked to the instructor.
5. Course is linked to a category.

## Section Creation

1. Instructor creates a section.
2. Section is linked to the course.

## Subsection Creation

1. Instructor creates a subsection.
2. Lecture video is uploaded to Cloudinary.
3. Video URL and duration are saved.
4. Subsection is linked to the section.

## Student Enrollment

1. Student purchases the course.
2. Razorpay creates and verifies payment.
3. Student is added to the course.
4. Course is added to the student's account.
5. Course progress record is created.

## Course Progress

1. Student watches a lecture.
2. Student marks it complete.
3. Subsection ID is added to completed lectures.
4. Backend calculates progress percentage.
5. Frontend displays the progress bar.

---

# 16. Instructor Analytics

The backend calculates:

- Total students enrolled in each course
- Total income generated by each course

Chart.js renders:

- Students per course
- Income per course

The frontend allows switching between the two chart views.

---

# 17. Deployment Configuration

The frontend includes Netlify-style redirects in:

```text
public/_redirects
build/_redirects
```

The redirect rule:

```text
/* /index.html 200
```

allows React Router routes to work on static frontend hosting.

The password-reset logic also contains a Vercel frontend URL, indicating that the frontend is configured for deployment on Vercel.

---

# 18. Main Technology Summary

## Frontend

- React 18
- ReactDOM
- React Router DOM
- Redux Toolkit
- React Redux
- Axios
- Tailwind CSS
- React Hook Form
- React Hot Toast
- React Icons
- Swiper
- React Dropzone
- React OTP Input
- React Rating Stars
- React Markdown
- Video React
- Chart.js
- React Chart.js 2
- Progress Bar
- Copy to Clipboard
- Razorpay Checkout

## Backend

- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- bcrypt
- CORS
- Cookie Parser
- Express File Upload
- Nodemailer
- OTP Generator
- Dotenv
- Crypto
- Nodemon

## External Services

- Cloudinary
- Razorpay
- SMTP email provider
- MongoDB database hosting
- Vercel/React frontend hosting

---

# 19. Short Project Explanation

> SkillCrafters is a full-stack MERN EdTech application. The React frontend uses Tailwind CSS for responsive design and Redux Toolkit for centralized state management. React Router handles public and private routes, while Axios communicates with the Express REST API.

> The backend uses MongoDB and Mongoose to store users, profiles, courses, categories, sections, lectures, ratings, and course progress. JWT and bcrypt provide authentication and password security.

> Cloudinary stores course images, thumbnails, profile pictures, and lecture videos. Razorpay handles course payments and signature verification. Nodemailer sends OTP verification, password reset, enrollment, payment, and contact emails.

> The platform supports separate student and instructor experiences. Students can browse and purchase courses, watch lectures, submit reviews, and track progress. Instructors can create courses, manage sections and lectures, view enrollments, and analyze course revenue and student statistics.
