# Backend Requirements - Quick Summary Table

## Page-by-Page Backend Needs

| Page | Key Features | Forms | Files/Storage | Database Tables | APIs/Services |
|------|-------------|-------|--------------|-----------------|----------------|
| **Home (index.html)** | Carousel, Stats, Testimonials | None | Images (carousel, testimonials) | `carousel_images`, `testimonials`, `statistics` | CMS Panel |
| **About** | History, Leadership, Staff Info | None | Leadership photos, school photos | `leadership_team`, `timeline_events`, `staff_statistics` | CMS Panel |
| **Facilities** | Facility descriptions & images | None | Facility images (6+) | `facilities` | CMS Panel, Image upload |
| **Student Resources** | 6 resource buttons linking to data | None | PDFs (Uniforms, Timetable, Policies) | `student_results`, `toppers`, `timetables`, `policies` | PDF storage, Search API |
| **Admission** | Application form, Fee structure | **Admission Form** | Birth cert, previous school cert, Aadhar, photos | `applications`, `application_documents`, `fee_structure` | Form handler, File upload, Email, Payment gateway |
| **Gallery** | Photos & Videos | None | Gallery images (9+), Videos (3) | `gallery_photos`, `gallery_videos`, `events` | Media upload, CDN |
| **Links & Notices** | Notices list, Downloadable docs | None | PDFs (Curriculum, Calendar, Policies, Prospectus, Fee, Staff) | `notices`, `documents` | Email alerts, PDF storage |
| **FAQ & Contact** | Contact form, FAQs | **Contact Form** | None initially | `contact_inquiries`, `faqs` | Form handler, Email service |
| **Mandatory Disclosure** | Results table, Staff table, Infrastructure | None | PDFs (6 documents) | `school_general_info`, `class_results`, `teaching_staff`, `infrastructure` | PDF storage, Search/Filter API |

---

## Critical Infrastructure Components

### 1. **File Storage System** ⭐⭐⭐ (CRITICAL)
```
Files to store:
├── PDFs (6 mandatory): Curriculum, Calendar, Policies, Prospectus, Fee, Staff
├── Images: Carousel (4), Toppers (4), Facilities (4+), Leadership (3), Gallery (9+), Events (4)
├── Videos: 3-5 school videos
└── User uploads: Admission forms (scanned documents)

Total: ~2-5 GB initially, growing to 20+ GB/year
```

**Recommended:** AWS S3, Google Cloud Storage, or Cloudinary

---

### 2. **Email Service System** ⭐⭐⭐ (CRITICAL)
```
Emails needed for:
├── Contact form confirmations
├── Admission application confirmations
├── Notice announcements to parents
├── Application status updates
├── New inquiry notifications to admin
└── Inquiry response confirmations

Volume: 100-500+ emails/month
```

**Recommended:** SendGrid, AWS SES, or Mailgun

---

### 3. **Database System** ⭐⭐⭐ (CRITICAL)
```
Must support:
├── User authentication (admin)
├── Content management (text, images, PDFs)
├── Form submissions storage
├── Results & rankings
├── Staff information
└── Application tracking
```

**Recommended:** PostgreSQL or MySQL

---

### 4. **Admin Panel/CMS** ⭐⭐⭐ (CRITICAL)
```
Features needed:
├── Login authentication
├── Content CRUD (Create, Read, Update, Delete)
├── Image upload & management
├── PDF upload & versioning
├── Notice management & scheduling
├── Admission application review
├── Contact inquiry tracking
└── User role management (Admin, Editor)
```

**Recommended:** Build custom with Node.js/Django or use Strapi/Contentful

---

## Forms That Need Backend

### 1. **Admission Form** (admission.html)
```
Fields:
- Student name, DOB, gender
- Parent/Guardian name, email, phone
- Address (current & permanent)
- Previous school details
- Class applying for
- Document uploads:
  * Birth certificate
  * Previous school certificate
  * Aadhar card copy
  * Medical certificate
  * Parent ID proof

Backend needs:
✓ Form validation
✓ File upload handling
✓ Email confirmation
✓ Application tracking/status
✓ Payment processing
```

### 2. **Contact Form** (faq-contact.html)
```
Fields:
- Full Name
- Email
- Phone
- Subject (dropdown)
- Message

Backend needs:
✓ Form validation
✓ Email to admin
✓ Auto-reply to user
✓ Inquiry storage & tracking
✓ Response tracking
```

---

## Most Critical Pages (Requiring Most Backend Work)

### 🔴 **TIER 1 - Very Complex**
1. **Admission Page** - Form, file uploads, payment, tracking
2. **Mandatory Disclosure** - Multiple tables, PDFs, search/filter
3. **Student Resources** - Multiple linked features, file management

### 🟠 **TIER 2 - Moderate**
1. **Links & Notices** - Notice management, PDF storage
2. **Gallery** - Image/video management, upload system
3. **Home** - Carousel management, testimonials, stats

### 🟡 **TIER 3 - Simple**
1. **FAQ & Contact** - Contact form, FAQ management
2. **About** - Text content, team photos
3. **Facilities** - Facility descriptions & images

---

## Implementation Quick Start

### Minimal Backend (Static Content Only)
```
If you want ZERO backend initially:
- Convert all HTML to static pages
- Use Google Forms for contact/admission (embedded)
- Host PDFs on GitHub or AWS S3
- Use Disqus for comments
Time: 1 day
Cost: $0 (free tier services)
```

### Lightweight Backend (Basic CMS)
```
Tech Stack:
- Node.js + Express
- MongoDB
- AWS S3 for storage
- SendGrid for emails

Includes:
✓ Admin panel
✓ Contact form handling
✓ Notice management
✓ PDF storage
✓ File uploads

Time: 4-6 weeks
Cost: $100-200/month
```

### Full-Featured Backend (Complete System)
```
Tech Stack:
- Node.js/Python Django
- PostgreSQL
- AWS services (S3, SES, RDS)
- Custom admin dashboard
- Payment gateway (Razorpay/PayPal)

Includes:
✓ Everything above PLUS:
✓ Student portal
✓ Result uploads & tracking
✓ Admission form with payment
✓ Multi-user dashboard
✓ Analytics & reporting

Time: 8-12 weeks
Cost: $200-500/month
```

---

## Database Schema Overview

### Essential Tables

```sql
-- Users/Authentication
CREATE TABLE admins (
    id INT PRIMARY KEY,
    username VARCHAR(100) UNIQUE,
    password_hash VARCHAR(255),
    role ENUM('admin', 'editor', 'teacher')
);

-- Content Management
CREATE TABLE school_general_info (
    id INT PRIMARY KEY,
    school_name VARCHAR(255),
    principal_name VARCHAR(255),
    address TEXT,
    phone VARCHAR(20),
    email VARCHAR(100),
    board VARCHAR(50),
    affiliation_number VARCHAR(50)
);

-- Home Page
CREATE TABLE carousel_images (
    id INT PRIMARY KEY,
    image_url VARCHAR(500),
    title VARCHAR(255),
    order_position INT,
    created_at TIMESTAMP
);

CREATE TABLE testimonials (
    id INT PRIMARY KEY,
    parent_name VARCHAR(255),
    student_class VARCHAR(50),
    rating INT (1-5),
    message TEXT,
    photo_url VARCHAR(500),
    created_at TIMESTAMP
);

-- Results & Academic
CREATE TABLE class_results (
    id INT PRIMARY KEY,
    class_level VARCHAR(20),
    registration_no VARCHAR(50) UNIQUE,
    student_name VARCHAR(255),
    total_marks INT,
    percentage DECIMAL(5,2),
    grade VARCHAR(5),
    result ENUM('Pass', 'Fail'),
    academic_year VARCHAR(10)
);

CREATE TABLE academic_toppers (
    id INT PRIMARY KEY,
    student_name VARCHAR(255),
    class_level VARCHAR(20),
    percentage DECIMAL(5,2),
    photo_url VARCHAR(500),
    academic_year VARCHAR(10)
);

-- Teaching Staff
CREATE TABLE teaching_staff (
    id INT PRIMARY KEY,
    name VARCHAR(255),
    designation VARCHAR(100),
    subject VARCHAR(100),
    qualification VARCHAR(255),
    experience_years INT,
    photo_url VARCHAR(500)
);

-- Admission
CREATE TABLE applications (
    id INT PRIMARY KEY,
    student_name VARCHAR(255),
    student_dob DATE,
    parent_name VARCHAR(255),
    parent_email VARCHAR(100),
    parent_phone VARCHAR(20),
    class_applying_for VARCHAR(20),
    application_date TIMESTAMP,
    status ENUM('Submitted', 'Under Review', 'Shortlisted', 'Rejected', 'Admitted'),
    notes TEXT
);

CREATE TABLE application_documents (
    id INT PRIMARY KEY,
    application_id INT,
    document_type VARCHAR(100),
    file_path VARCHAR(500),
    upload_date TIMESTAMP,
    FOREIGN KEY (application_id) REFERENCES applications(id)
);

-- Notices & Documents
CREATE TABLE notices (
    id INT PRIMARY KEY,
    title VARCHAR(255),
    content TEXT,
    priority ENUM('Urgent', 'Important', 'Info', 'Reminder'),
    attachment_url VARCHAR(500),
    posted_date TIMESTAMP,
    posted_by INT,
    FOREIGN KEY (posted_by) REFERENCES admins(id)
);

CREATE TABLE documents (
    id INT PRIMARY KEY,
    document_name VARCHAR(255),
    document_type VARCHAR(100),
    file_url VARCHAR(500),
    version VARCHAR(10),
    upload_date TIMESTAMP,
    uploaded_by INT,
    FOREIGN KEY (uploaded_by) REFERENCES admins(id)
);

-- Contact & Inquiries
CREATE TABLE contact_inquiries (
    id INT PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(100),
    phone VARCHAR(20),
    subject VARCHAR(255),
    message TEXT,
    inquiry_date TIMESTAMP,
    status ENUM('New', 'In Progress', 'Resolved'),
    response TEXT,
    response_date TIMESTAMP
);

CREATE TABLE faqs (
    id INT PRIMARY KEY,
    question TEXT,
    answer TEXT,
    category VARCHAR(100),
    order_position INT,
    created_at TIMESTAMP
);

-- Gallery
CREATE TABLE gallery_photos (
    id INT PRIMARY KEY,
    title VARCHAR(255),
    description TEXT,
    image_url VARCHAR(500),
    category VARCHAR(100),
    upload_date TIMESTAMP
);

CREATE TABLE gallery_videos (
    id INT PRIMARY KEY,
    title VARCHAR(255),
    description TEXT,
    video_url VARCHAR(500),
    video_type ENUM('YouTube', 'Vimeo', 'Custom'),
    upload_date TIMESTAMP
);

CREATE TABLE school_events (
    id INT PRIMARY KEY,
    event_name VARCHAR(255),
    event_date DATE,
    description TEXT,
    event_photo_url VARCHAR(500),
    created_at TIMESTAMP
);
```

---

## File Upload Strategy

### Current Placeholders to Replace:

**Mandatory Disclosure PDFs (6 files):**
```
1. /documents/curriculum.pdf
2. /documents/annual-calendar.pdf
3. /documents/school-policies.pdf
4. /documents/prospectus.pdf
5. /documents/fee-structure.pdf
6. /documents/staff-list.pdf
```

**Images by Page:**
```
Home:
- carousel-1.jpg, carousel-2.jpg, carousel-3.jpg, carousel-4.jpg
- testimonial-parent-1.jpg, testimonial-parent-2.jpg

About:
- school-overview.jpg
- principal.jpg, vice-principal.jpg, academic-head.jpg

Facilities:
- art-rooms.jpg, auditorium.jpg, classrooms.jpg, computer-labs.jpg
- lab-physics.jpg, lab-chemistry.jpg, lab-biology.jpg

Gallery:
- gallery-1.jpg ... gallery-9.jpg
- event-photos (multiple)

Leadership:
- principal.jpg, vice-principal.jpg, academic-head.jpg

Toppers:
- student-1.jpg ... student-4.jpg
```

---

## Security Checklist

- [ ] Enable HTTPS/SSL
- [ ] Encrypt student data in database
- [ ] Implement rate limiting on forms
- [ ] Validate all file uploads
- [ ] Scan uploads for malware
- [ ] Secure admin login (strong passwords, 2FA)
- [ ] Regular database backups
- [ ] SQL injection prevention (prepared statements)
- [ ] XSS protection
- [ ] CSRF token protection
- [ ] Audit logs for sensitive actions
- [ ] GDPR compliance for student data

---

## Next Actions for You

**Choose ONE:**

### Option A: Use No-Code Solution (Fastest)
→ Keep static HTML + use Google Forms + Airtable + Zapier
- Time: 2-3 days
- Cost: $0-50/month
- No coding needed

### Option B: Hire Developer
→ Get a full-stack developer to build the backend
- Time: 8-12 weeks
- Cost: $3000-8000 (one-time) + $200-500/month
- Fully custom solution

### Option C: Use CMS Platform
→ WordPress with plugins or Webflow
- Time: 3-4 weeks
- Cost: $50-200/month
- Less coding, more drag-and-drop

### Option D: Use Backend-as-a-Service
→ Firebase, Supabase, or Appwrite
- Time: 2-3 weeks
- Cost: $0-100/month (pay-as-you-go)
- Moderate technical knowledge needed

**Which approach interests you most?**
