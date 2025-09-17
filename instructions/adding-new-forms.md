# 📝 Adding New Forms to Your Leads Management System

This guide walks you through adding new form types to your existing leads management system. Your current "Simple Form" is working perfectly, and this guide will help you add more complex forms like "Quote Request Form", "Project Consultation Form", etc.

## 🎯 **Overview**

Your system currently supports:
- ✅ **Simple Form**: Basic contact form with name, email, project type, and project details
- 🔮 **Future Forms**: This guide helps you add more complex forms

## 🏗️ **System Architecture**

```
Website Form → Next.js API → n8n Workflow → Supabase Database → Leads Management UI
```

Each form type is identified by a `form_type` field that flows through the entire system.

---

## 🚀 **Step-by-Step Guide: Adding a New Form**

### **Example: Adding a "Quote Request Form"**

Let's create a more detailed form that includes budget, timeline, and service preferences.

---

## **Step 1: Create the New Form Component**

Create a new form component: `src/components/forms/QuoteRequestForm.tsx`

```tsx
'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/lib/theme-context';
import { quoteRequestSchema, type QuoteRequestData } from '@/lib/validations/quote-request-form';
import { Sparkles, ArrowRight, ChevronDown, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

interface QuoteRequestFormProps {
  className?: string;
}

export default function QuoteRequestForm({ className = '' }: QuoteRequestFormProps) {
  const { theme } = useTheme();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<QuoteRequestData>({
    resolver: zodResolver(quoteRequestSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      phone: '',
      projectType: undefined,
      projectDetails: '',
      budgetRange: undefined,
      timeline: undefined,
      servicesNeeded: [],
      currentWebsite: '',
      form_type: 'Quote Request Form',
    },
  });

  const onSubmit = async (data: QuoteRequestData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setSubmitMessage('');

    try {
      const response = await fetch('/api/quote-request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus('success');
        setSubmitMessage(result.message);
        reset();
      } else {
        setSubmitStatus('error');
        setSubmitMessage(result.message);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
      setSubmitMessage('Something went wrong. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reset status after 5 seconds
  React.useEffect(() => {
    if (submitStatus !== 'idle') {
      const timer = setTimeout(() => {
        setSubmitStatus('idle');
        setSubmitMessage('');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [submitStatus]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={`space-y-6 ${className}`}>
      {/* Hidden form type field */}
      <input {...register('form_type')} type="hidden" value="Quote Request Form" />
      
      {/* Status Messages */}
      {submitStatus !== 'idle' && (
        <div className={`p-4 rounded-lg border flex items-center gap-3 ${
          submitStatus === 'success'
            ? theme === 'light'
              ? 'bg-green-50 border-green-200 text-green-800'
              : 'bg-green-900/20 border-green-700 text-green-300'
            : theme === 'light'
              ? 'bg-red-50 border-red-200 text-red-800'
              : 'bg-red-900/20 border-red-700 text-red-300'
        }`}>
          {submitStatus === 'success' ? (
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
          )}
          <p className="text-sm font-medium">{submitMessage}</p>
        </div>
      )}

      {/* Contact Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Contact Information</h3>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Name *</label>
            <input
              {...register('name')}
              type="text"
              className="w-full px-4 py-3 rounded-xl border"
              placeholder="Your name"
              disabled={isSubmitting}
            />
            {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Email *</label>
            <input
              {...register('email')}
              type="email"
              className="w-full px-4 py-3 rounded-xl border"
              placeholder="your@email.com"
              disabled={isSubmitting}
            />
            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Company</label>
            <input
              {...register('company')}
              type="text"
              className="w-full px-4 py-3 rounded-xl border"
              placeholder="Your company"
              disabled={isSubmitting}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Phone</label>
            <input
              {...register('phone')}
              type="tel"
              className="w-full px-4 py-3 rounded-xl border"
              placeholder="Your phone number"
              disabled={isSubmitting}
            />
          </div>
        </div>
      </div>

      {/* Project Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Project Information</h3>
        
        <div>
          <label className="block text-sm font-medium mb-2">Project Type *</label>
          <select
            {...register('projectType')}
            className="w-full px-4 py-3 rounded-xl border"
            disabled={isSubmitting}
          >
            <option value="">Select project type</option>
            <option value="website">Website</option>
            <option value="webapp">Web Application</option>
            <option value="ecommerce">E-commerce Store</option>
            <option value="redesign">Website Redesign</option>
            <option value="maintenance">Website Maintenance</option>
            <option value="other">Other</option>
          </select>
          {errors.projectType && <p className="text-red-400 text-xs mt-1">{errors.projectType.message}</p>}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Budget Range *</label>
            <select
              {...register('budgetRange')}
              className="w-full px-4 py-3 rounded-xl border"
              disabled={isSubmitting}
            >
              <option value="">Select budget range</option>
              <option value="under-5k">Under $5,000</option>
              <option value="5k-10k">$5,000 - $10,000</option>
              <option value="10k-25k">$10,000 - $25,000</option>
              <option value="25k-50k">$25,000 - $50,000</option>
              <option value="50k-plus">$50,000+</option>
            </select>
            {errors.budgetRange && <p className="text-red-400 text-xs mt-1">{errors.budgetRange.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Timeline *</label>
            <select
              {...register('timeline')}
              className="w-full px-4 py-3 rounded-xl border"
              disabled={isSubmitting}
            >
              <option value="">Select timeline</option>
              <option value="asap">ASAP</option>
              <option value="1-month">Within 1 month</option>
              <option value="2-3-months">2-3 months</option>
              <option value="3-6-months">3-6 months</option>
              <option value="6-plus-months">6+ months</option>
            </select>
            {errors.timeline && <p className="text-red-400 text-xs mt-1">{errors.timeline.message}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Current Website (if any)</label>
          <input
            {...register('currentWebsite')}
            type="url"
            className="w-full px-4 py-3 rounded-xl border"
            placeholder="https://yourwebsite.com"
            disabled={isSubmitting}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Project Details *</label>
          <textarea
            {...register('projectDetails')}
            rows={4}
            className="w-full px-4 py-3 rounded-xl border"
            placeholder="Tell us about your project goals, requirements, and any specific features you need..."
            disabled={isSubmitting}
          />
          {errors.projectDetails && <p className="text-red-400 text-xs mt-1">{errors.projectDetails.message}</p>}
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-4">
        <Button 
          type="submit"
          disabled={isSubmitting || submitStatus === 'success'}
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-4 px-6 shadow-xl hover:shadow-orange-500/50 transition-all duration-300 hover:scale-[1.02] border-0 rounded-xl"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin mr-2" />
              Sending Quote Request...
            </>
          ) : submitStatus === 'success' ? (
            <>
              <CheckCircle className="w-5 h-5 mr-2" />
              Quote Request Sent!
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 mr-2" />
              Request Quote
              <ArrowRight className="w-5 h-5 ml-2" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
```

---

## **Step 2: Create Form Validation Schema**

Create `src/lib/validations/quote-request-form.ts`:

```typescript
import { z } from 'zod';

export const quoteRequestSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Please enter a valid email'),
  company: z.string().optional(),
  phone: z.string().optional(),
  projectType: z.string().min(1, 'Please select a project type'),
  projectDetails: z.string().min(20, 'Please provide more details about your project (minimum 20 characters)'),
  budgetRange: z.string().min(1, 'Please select a budget range'),
  timeline: z.string().min(1, 'Please select a timeline'),
  servicesNeeded: z.array(z.string()).optional(),
  currentWebsite: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
  form_type: z.string().default('Quote Request Form'),
});

export type QuoteRequestData = z.infer<typeof quoteRequestSchema>;

export interface QuoteRequestResponse {
  success: boolean;
  message: string;
  data?: any;
}
```

---

## **Step 3: Create API Route**

Create `src/app/api/quote-request/route.ts`:

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { quoteRequestSchema } from '@/lib/validations/quote-request-form';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate the form data
    const validatedData = quoteRequestSchema.parse(body);
    
    // Add additional metadata
    const formData = {
      ...validatedData,
      userAgent: request.headers.get('user-agent') || 'Unknown',
      timestamp: new Date().toISOString(),
      referrer: request.headers.get('referer') || 'Direct',
    };

    // Send to n8n webhook (replace with your actual n8n webhook URL)
    const n8nResponse = await fetch('YOUR_N8N_WEBHOOK_URL_HERE', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (!n8nResponse.ok) {
      throw new Error('Failed to submit to n8n workflow');
    }

    return NextResponse.json({
      success: true,
      message: 'Quote request submitted successfully! We\'ll get back to you within 24 hours.',
    });

  } catch (error) {
    console.error('Quote request submission error:', error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json({
        success: false,
        message: 'Please check your form data and try again.',
        errors: error.errors,
      }, { status: 400 });
    }

    return NextResponse.json({
      success: false,
      message: 'Something went wrong. Please try again or contact us directly.',
    }, { status: 500 });
  }
}
```

---

## **Step 4: Update n8n Workflow**

### **Option A: Create New Workflow (Recommended)**

1. **Duplicate** your existing "Simple Contact Form" workflow
2. **Rename** it to "Quote Request Form"
3. **Update the webhook URL** in your API route
4. **Modify the "Create a row" node** to handle additional fields:

```json
{
  "name": "{{ $json.name }}",
  "email": "{{ $json.email }}",
  "phone": "{{ $json.phone }}",
  "company": "{{ $json.company }}",
  "source_type": "website",
  "form_type": "Quote Request Form",
  "budget_range": "{{ $json.budgetRange }}",
  "timeline": "{{ $json.timeline }}",
  "source_details": {
    "projectType": "{{ $json.projectType }}",
    "projectDetails": "{{ $json.projectDetails }}",
    "currentWebsite": "{{ $json.currentWebsite }}",
    "servicesNeeded": "{{ $json.servicesNeeded }}",
    "userAgent": "{{ $json.userAgent }}",
    "timestamp": "{{ $json.timestamp }}",
    "referrer": "{{ $json.referrer }}"
  },
  "status": "new",
  "priority": "high",
  "lead_score": 25
}
```

### **Option B: Use Dynamic Detection (Advanced)**

Modify your existing workflow to detect form type automatically:

```javascript
// In a Function node before "Create a row"
const formType = $input.first().json.form_type || 'Simple Form';
const priority = formType === 'Quote Request Form' ? 'high' : 'medium';
const leadScore = formType === 'Quote Request Form' ? 25 : 0;

return [{
  json: {
    ...$input.first().json,
    form_type: formType,
    priority: priority,
    lead_score: leadScore
  }
}];
```

---

## **Step 5: Update Database Schema (Optional)**

If you want to add dedicated columns for common fields:

```sql
-- Add columns for quote-specific fields
ALTER TABLE leads 
ADD COLUMN current_website_url TEXT,
ADD COLUMN services_needed TEXT[];

-- Update existing leads to have default form_type
UPDATE leads 
SET form_type = 'Simple Form' 
WHERE form_type IS NULL;
```

---

## **Step 6: Update UI Components**

The UI will automatically work with your new form type! However, you can enhance it:

### **Add Form-Specific Badges**

Update `src/components/admin/LeadsManagement.tsx`:

```typescript
// Enhanced form type display with different colors
const getFormTypeBadge = (formType: string) => {
  const formTypeConfig = {
    "Simple Form": { color: "bg-blue-900/50 text-blue-200", icon: "📝" },
    "Quote Request Form": { color: "bg-green-900/50 text-green-200", icon: "💰" },
    "Project Consultation Form": { color: "bg-purple-900/50 text-purple-200", icon: "🔍" },
    "Partnership Inquiry Form": { color: "bg-orange-900/50 text-orange-200", icon: "🤝" },
  };

  const config = formTypeConfig[formType as keyof typeof formTypeConfig] || formTypeConfig["Simple Form"];
  
  return (
    <Badge className={`${config.color} text-xs`}>
      {config.icon} {formType}
    </Badge>
  );
};

// Use in your column definition
{
  accessorKey: "form_type",
  header: "Form",
  cell: ({ row }: any) => (
    <div className="flex flex-wrap gap-1">
      {getFormTypeBadge(row.original.form_type || "Simple Form")}
    </div>
  )
},
```

### **Enhanced Detail View**

Update the lead detail page to show form-specific fields:

```typescript
// In your lead detail component
{lead.form_type === 'Quote Request Form' && (
  <>
    {lead.budget_range && (
      <div>
        <Label className="text-sm font-medium text-gray-400">Budget Range</Label>
        <p className="text-lg text-gray-200 mt-1">{lead.budget_range}</p>
      </div>
    )}
    
    {lead.source_details?.currentWebsite && (
      <div>
        <Label className="text-sm font-medium text-gray-400">Current Website</Label>
        <a 
          href={lead.source_details.currentWebsite} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-blue-400 hover:text-blue-300"
        >
          {lead.source_details.currentWebsite}
        </a>
      </div>
    )}
  </>
)}
```

---

## **Step 7: Testing Your New Form**

### **Testing Checklist:**

1. **✅ Form Validation**: Try submitting with missing required fields
2. **✅ Successful Submission**: Fill out the form completely and submit
3. **✅ n8n Workflow**: Check that the workflow executes successfully
4. **✅ Database Storage**: Verify the lead is created in Supabase with correct `form_type`
5. **✅ UI Display**: Check that the lead appears in your management dashboard
6. **✅ Detail View**: Click to view the lead details and verify all fields are displayed
7. **✅ Form Type Badge**: Confirm the "Quote Request Form" badge appears

### **Testing Commands:**

```bash
# Test form validation
curl -X POST http://localhost:3000/api/quote-request \
  -H "Content-Type: application/json" \
  -d '{"name":"","email":"invalid-email"}'

# Test successful submission
curl -X POST http://localhost:3000/api/quote-request \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "company": "Test Company",
    "projectType": "website",
    "projectDetails": "This is a test quote request for a new website project",
    "budgetRange": "10k-25k",
    "timeline": "2-3-months",
    "form_type": "Quote Request Form"
  }'
```

---

## **Step 8: Deploy and Go Live**

### **Deployment Checklist:**

1. **✅ Environment Variables**: Ensure n8n webhook URLs are set correctly
2. **✅ Database Migrations**: Run any necessary database updates
3. **✅ Form Testing**: Test the form on your live website
4. **✅ n8n Workflow**: Ensure the workflow is active and working
5. **✅ Email Notifications**: Test that you receive notifications for new quote requests

---

## 🎨 **Customization Ideas**

### **Form Type Variations:**

1. **Project Consultation Form**
   - `form_type: "Project Consultation Form"`
   - Fields: Consultation type, preferred meeting time, specific challenges
   - Higher lead score (30)

2. **Partnership Inquiry Form**
   - `form_type: "Partnership Inquiry Form"`
   - Fields: Partnership type, company size, proposal details
   - Highest priority and lead score (50)

3. **Support Request Form**
   - `form_type: "Support Request Form"`
   - Fields: Issue type, urgency, current plan
   - Different workflow (support team notification)

### **Advanced Features:**

1. **Conditional Fields**: Show/hide fields based on project type
2. **File Uploads**: Allow users to attach documents or images
3. **Multi-Step Forms**: Break complex forms into steps
4. **Progress Indicators**: Show completion progress
5. **Auto-Save**: Save form data as users type

---

## 🔧 **Troubleshooting**

### **Common Issues:**

1. **Form Not Submitting**
   - Check API route URL
   - Verify n8n webhook URL
   - Check console for JavaScript errors

2. **Data Not Appearing in UI**
   - Verify `form_type` field is being sent
   - Check Supabase database directly
   - Ensure real-time subscriptions are working

3. **Validation Errors**
   - Check Zod schema matches form fields
   - Verify required fields are marked correctly
   - Test with minimal valid data first

4. **n8n Workflow Issues**
   - Check execution logs in n8n
   - Verify webhook is receiving data
   - Test webhook URL directly with curl

### **Debug Commands:**

```bash
# Check API route
curl -X POST http://localhost:3000/api/quote-request \
  -H "Content-Type: application/json" \
  -d '{"test": "data"}'

# Check n8n webhook directly
curl -X POST YOUR_N8N_WEBHOOK_URL \
  -H "Content-Type: application/json" \
  -d '{"name": "Test", "email": "test@example.com"}'
```

---

## 📚 **Resources**

### **Documentation:**
- [React Hook Form](https://react-hook-form.com/)
- [Zod Validation](https://zod.dev/)
- [Next.js API Routes](https://nextjs.org/docs/api-routes/introduction)
- [Supabase Database](https://supabase.com/docs/guides/database)
- [n8n Workflows](https://docs.n8n.io/)

### **Your System Files:**
- `src/components/forms/ContactForm.tsx` - Your current simple form
- `src/lib/validations/contact-form.ts` - Current validation schema
- `src/app/api/contact/route.ts` - Current API route
- `src/components/admin/LeadsManagement.tsx` - Leads management UI
- `src/hooks/useSupabaseLeads.ts` - Database connection hook

---

## 🎉 **Conclusion**

You now have a complete system for adding new form types! Each new form will:

1. **Automatically appear** in your leads management dashboard
2. **Be categorized** by form type with appropriate badges
3. **Trigger appropriate workflows** in n8n
4. **Store data properly** in your Supabase database
5. **Display beautifully** in your admin interface

The system is designed to be scalable, maintainable, and professional. You can add as many form types as needed without modifying the core leads management system!

**Happy form building! 🚀**
