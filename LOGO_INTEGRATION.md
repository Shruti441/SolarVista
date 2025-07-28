# Company Logo Integration Guide

## How to Add Your Company Logo

### 1. Upload Your Logo
- Save your company logo file (PNG, SVG, or JPG) in the `client/public` folder
- Recommended formats: SVG (best for scalability) or PNG with transparent background
- Suggested size: 64x64px to 128x128px for optimal display

### 2. Update Login Page
In `client/src/pages/login.tsx`, replace this section:
```jsx
<div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
  <CloudSun className="text-white" size={36} />
</div>
```

With:
```jsx
<div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
  <img src="/your-logo.png" alt="Volttera Logo" className="w-16 h-16 object-contain" />
</div>
```

### 3. Update Sidebar Logo
In `client/src/components/dashboard/Sidebar.tsx`, replace this section:
```jsx
<div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center shadow-lg">
  <CloudSun className="text-white" size={20} />
</div>
```

With:
```jsx
<div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg">
  <img src="/your-logo.png" alt="Volttera Logo" className="w-8 h-8 object-contain" />
</div>
```

### 4. Update Header Logo
In `client/src/components/dashboard/Header.tsx`, replace this section:
```jsx
<div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center shadow-lg">
  <CloudSun className="text-white" size={20} />
</div>
```

With:
```jsx
<div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg">
  <img src="/your-logo.png" alt="Volttera Logo" className="w-8 h-8 object-contain" />
</div>
```

### 5. Example File Structure
```
client/
├── public/
│   ├── your-logo.png        <- Your logo file here
│   └── favicon.ico
├── src/
│   ├── pages/
│   │   └── login.tsx        <- Update logo here
│   └── components/
│       └── dashboard/
│           ├── Sidebar.tsx  <- Update logo here
│           └── Header.tsx   <- Update logo here
```

## Current Status
✅ All styling issues have been fixed:
- Sign in button is now clearly visible with proper white text on blue background
- Sidebar navigation buttons show proper hover states and active selection
- Modern gradient-based design implemented throughout
- "Volttera Dashboard" branding updated across all components

## Ready for Logo Integration
Simply upload your logo file and follow the steps above to replace the placeholder CloudSun icons with your company branding.