# Cloudinary Setup Guide - For Free File Storage

## What is Cloudinary?

Cloudinary is a cloud storage service for images and PDFs. It's:
- ✅ FREE (10 GB storage)
- ✅ Fast & Reliable
- ✅ Automatic image optimization
- ✅ No coding required
- ✅ Easy to share files

---

## Step-by-Step Setup

### **Step 1: Create Cloudinary Account**

1. Go to: https://cloudinary.com/users/register/free
2. Sign up with email or Google account
3. Verify your email
4. Done! You're logged in

### **Step 2: Get Your Cloud Name**

1. Go to your Dashboard: https://cloudinary.com/console
2. Look for **"Cloud Name"** (something like: `dxy1a2b3c`)
3. **Copy and save it** - you'll need this later

### **Step 3: Upload Your Files**

#### **Option A: Via Web Interface (Easiest)**

1. In Cloudinary Dashboard, click **"Media Library"**
2. Click **"Upload"** button
3. Upload your files:
   - PDFs (6 files)
   - Images (carousel, facilities, toppers, gallery, leadership)
   - Keep organized in folders

#### **Option B: Via Cloudinary Widget**

Create a simple HTML page to upload files:

```html
<!DOCTYPE html>
<html>
<head>
    <script src="https://upload-widget.cloudinary.com/latest/sources/index.js"></script>
</head>
<body>
    <button id="upload_widget" class="cloudinary-button">Upload Files</button>

    <script>
        const cw = cloudinary.createUploadWidget({
            cloudName: "YOUR_CLOUD_NAME",
            uploadPreset: "YOUR_UPLOAD_PRESET"
        }, (error, result) => {
            if (!error && result && result.event === "success") {
                console.log('Done! Here is the image info: ', result.info);
                // Copy the URL from result.info.url
            }
        });
        document.getElementById("upload_widget").addEventListener("click", () => {
            cw.open();
        });
    </script>
</body>
</html>
```

---

## Getting Your File URLs

### **After uploading files:**

1. Go to **"Media Library"**
2. Click on a file
3. Copy the **"URL"** link

#### **Example URLs:**

```
PDF:
https://res.cloudinary.com/YOUR_CLOUD_NAME/image/upload/v1234567890/curriculum.pdf

Image:
https://res.cloudinary.com/YOUR_CLOUD_NAME/image/upload/v1234567890/carousel-banner-1.jpg

Video:
https://res.cloudinary.com/YOUR_CLOUD_NAME/video/upload/v1234567890/campus-tour.mp4
```

---

## Update Your HTML Files with Cloudinary URLs

### **For PDFs in mandatory-disclosure.html:**

**Find:**
```html
<a href="#" class="...">Download PDF</a>
```

**Replace with:**
```html
<a href="https://res.cloudinary.com/YOUR_CLOUD_NAME/image/upload/v1234567890/curriculum.pdf"
   class="..." download>Download PDF</a>
```

### **For Images in index.html (carousel):**

**Find:**
```html
<img src="https://placehold.co/1920x500/..." alt="Welcome Slide 1">
```

**Replace with:**
```html
<img src="https://res.cloudinary.com/YOUR_CLOUD_NAME/image/upload/w_1920,h_500,c_fill/v1234567890/carousel-banner-1.jpg"
     alt="Welcome Slide 1">
```

### **For Images in gallery.html:**

**Find:**
```html
<img src="https://placehold.co/400x300" alt="...">
```

**Replace with:**
```html
<img src="https://res.cloudinary.com/YOUR_CLOUD_NAME/image/upload/w_400,h_300,c_fill/v1234567890/gallery-photo-1.jpg"
     alt="...">
```

---

## Cloudinary Organization Tips

### **Folder Structure in Cloudinary:**

```
curriculum/
├── curriculum-cbse-2024.pdf
├── curriculum-v1-2023.pdf

annual-calendar/
├── calendar-2024-2025.pdf
├── calendar-2023-2024.pdf

carousel/
├── banner-1.jpg
├── banner-2.jpg
├── banner-3.jpg
├── banner-4.jpg

facilities/
├── art-rooms.jpg
├── auditorium.jpg
├── classrooms.jpg
├── computer-labs.jpg

toppers/
├── student-1.jpg
├── student-2.jpg
├── student-3.jpg
├── student-4.jpg

gallery/
├── event-1.jpg
├── event-2.jpg
├── event-3.jpg
... (up to 9+)

leadership/
├── principal.jpg
├── vice-principal.jpg
├── academic-head.jpg
```

---

## Cloudinary Settings for School Website

### **Image Optimization:**

Cloudinary automatically optimizes images. For web use, add these parameters to URLs:

```
Quality optimization:
?q_auto=best

Auto format (WebP for faster loading):
?f_auto

Responsive width:
?w_1920&h_500&c_fill

Example URL:
https://res.cloudinary.com/YOUR_CLOUD_NAME/image/upload/w_1920,h_500,c_fill,q_auto,f_auto/v123/carousel-1.jpg
```

---

## Using Placeholders While Uploading

Until you upload all files to Cloudinary, keep using placeholders:

```html
<!-- Placeholder (while you prepare files) -->
<img src="https://placehold.co/1920x500/..." alt="...">

<!-- Replace with Cloudinary URL when ready -->
<img src="https://res.cloudinary.com/YOUR_CLOUD_NAME/image/upload/.../carousel-1.jpg" alt="...">
```

---

## Common Cloudinary Tasks

### **Task 1: Get Direct Download Link for PDF**

1. Upload PDF to Cloudinary
2. Right-click the file
3. Select **"Copy Link"**
4. Use in your HTML:

```html
<a href="https://res.cloudinary.com/..." download="filename.pdf">
    Download PDF
</a>
```

### **Task 2: Organize Files in Folders**

1. In Media Library, click **"Create Folder"**
2. Name it (e.g., "PDFs", "Carousel", "Toppers")
3. Drag files into folders
4. Folder structure appears in URL automatically

### **Task 3: Replace Old Version with New**

1. Delete old file from Cloudinary
2. Upload new file with same name
3. URLs automatically update

### **Task 4: Share Files with Others**

1. Right-click file
2. Click **"Share"**
3. Copy shareable link
4. Share with team members

---

## Quick File Checklist for Upload

### **PDFs (6 files) - ~40 MB:**
- [ ] curriculum.pdf
- [ ] annual-calendar.pdf
- [ ] school-policies.pdf
- [ ] prospectus.pdf
- [ ] fee-structure.pdf
- [ ] staff-list.pdf

### **Images - ~500 MB:**
- [ ] carousel-banner-1.jpg
- [ ] carousel-banner-2.jpg
- [ ] carousel-banner-3.jpg
- [ ] carousel-banner-4.jpg
- [ ] principal-photo.jpg
- [ ] vice-principal-photo.jpg
- [ ] academic-head-photo.jpg
- [ ] art-rooms.jpg
- [ ] auditorium.jpg
- [ ] classrooms.jpg
- [ ] computer-labs.jpg
- [ ] topper-student-1.jpg
- [ ] topper-student-2.jpg
- [ ] topper-student-3.jpg
- [ ] topper-student-4.jpg
- [ ] gallery-photo-1.jpg through gallery-photo-9.jpg
- [ ] event-sports-day.jpg
- [ ] event-science-fair.jpg
- [ ] event-cultural.jpg
- [ ] event-founders-day.jpg

### **Videos (3 or use YouTube):**
- [ ] campus-tour.mp4 (or YouTube embed)
- [ ] student-testimonials.mp4 (or YouTube embed)
- [ ] sports-highlights.mp4 (or YouTube embed)

**Total Upload: ~1-2 GB** (about 30 minutes to upload)

---

## Cloudinary Free Tier Limits

| Feature | Limit |
|---------|-------|
| Storage | 10 GB |
| Monthly bandwidth | 20 GB |
| Transformations | Unlimited |
| Image uploads | Unlimited |
| Delivery | CDN (fast) |
| Cost | FREE |

**This is more than enough for a school website!**

---

## Troubleshooting

### **Problem: URL not working**

**Solution:**
1. Check Cloud Name is correct
2. Verify file was uploaded successfully
3. Check URL format (copy from Cloudinary directly)

### **Problem: Image loading slowly**

**Solution:**
1. Add optimization parameters:
   ```
   ?w_400&h_300&c_fill&q_auto&f_auto
   ```
2. Check file size (should be <500KB)

### **Problem: Upload failed**

**Solution:**
1. Check file size (PDFs should be <10MB)
2. Check file type (supported: JPG, PNG, PDF, GIF)
3. Try uploading again

---

## Next Steps

1. ✅ Create Cloudinary account
2. ✅ Prepare your files (PDFs, images)
3. ✅ Upload to Cloudinary
4. ✅ Copy URLs
5. ✅ Update HTML files with URLs
6. ✅ Test all links
7. ✅ Deploy to Netlify!

---

## Example: How to Update One Page

### **Example: Update Home Page Carousel**

**Currently in index.html:**
```html
<img src="https://placehold.co/1920x500/4a5568/ffffff?text=Student+with+Glasses" alt="Welcome Slide 1">
```

**Step 1:** Upload image to Cloudinary, get URL:
```
https://res.cloudinary.com/school123/image/upload/v1234567890/carousel-banner-1.jpg
```

**Step 2:** Replace in index.html:
```html
<img src="https://res.cloudinary.com/school123/image/upload/w_1920,h_500,c_fill,q_auto,f_auto/v1234567890/carousel-banner-1.jpg"
     alt="Welcome Slide 1">
```

**Done!** Image now loads from Cloudinary instead of placeholder.

---

## Cost Breakdown

| What | Cost |
|------|------|
| Cloudinary free tier | $0/month |
| 10 GB storage | FREE |
| Unlimited transformations | FREE |
| CDN delivery | FREE |
| **Total** | **$0/month** |

---

## Support

- Cloudinary Docs: https://cloudinary.com/documentation
- Free tier FAQ: https://cloudinary.com/pricing
- Help Center: https://support.cloudinary.com
