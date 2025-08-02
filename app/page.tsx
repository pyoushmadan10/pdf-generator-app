"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { User, Mail, Phone, Briefcase, FileText, Download, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Document, Page, Text, StyleSheet, pdf } from "@react-pdf/renderer"

interface FormData {
  name: string
  email: string
  phone: string
  position: string
  description: string
}

export default function HomePage() {
  const router = useRouter()
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    position: "",
    description: "",
  })
  const [errors, setErrors] = useState<{ [key in keyof FormData]?: string }>({})

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const handleViewPDF = () => {
    const newErrors: { [key in keyof FormData]?: string } = {}
    if (!formData.name) newErrors.name = "Name is required"
    if (!formData.email) newErrors.email = "Email is required"
    if (!formData.phone) newErrors.phone = "Phone number is required"
    if (!formData.position) newErrors.position = "Position is required"
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    // Store form data in localStorage for the preview page
    localStorage.setItem("formData", JSON.stringify(formData))
    router.push("/preview")
  }

  const handleDownloadPDF = () => {
    if (!isFormValid) return

    const styles = StyleSheet.create({
      page: { padding: 30 },
      section: { marginBottom: 10 },
      label: { fontWeight: "bold", fontSize: 14, marginBottom: 2 },
      value: { fontSize: 12, marginBottom: 6 },
    })

    const MyDocument = (
      <Document>
        <Page style={styles.page}>
          <Text style={styles.section}>
            <Text style={styles.label}>Name: </Text>
            <Text style={styles.value}>{formData.name}</Text>
          </Text>
          <Text style={styles.section}>
            <Text style={styles.label}>Email: </Text>
            <Text style={styles.value}>{formData.email}</Text>
          </Text>
          <Text style={styles.section}>
            <Text style={styles.label}>Phone Number: </Text>
            <Text style={styles.value}>{formData.phone}</Text>
          </Text>
          <Text style={styles.section}>
            <Text style={styles.label}>Position: </Text>
            <Text style={styles.value}>{formData.position}</Text>
          </Text>
          <Text style={styles.section}>
            <Text style={styles.label}>Description: </Text>
            <Text style={styles.value}>{formData.description || "No description provided"}</Text>
          </Text>
        </Page>
      </Document>
    )

    pdf(MyDocument)
      .toBlob()
      .then((blob) => {
        const url = URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = "user_details.pdf"
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
      })
      .catch((err) => {
        alert("Failed to generate PDF")
        console.error(err)
      })
  }

  const isFormValid = formData.name && formData.email && formData.phone && formData.position

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg max-w-2xl w-full">
        <h1 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-8">Add Your details</h1>

        <div className="space-y-6">
          {/* Name Field */}
          <div className="relative">
            <div className="flex items-center bg-gray-50 rounded-2xl border border-gray-200 px-4 py-4 focus-within:border-gray-300 focus-within:bg-white transition-colors">
              <User className="h-5 w-5 text-gray-400 mr-3 flex-shrink-0" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  placeholder="e.g. John Doe"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="w-full bg-transparent border-none outline-none text-gray-900 placeholder-gray-400"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>
            </div>
          </div>

          {/* Email Field */}
          <div className="relative">
            <div className="flex items-center bg-gray-50 rounded-2xl border border-gray-200 px-4 py-4 focus-within:border-gray-300 focus-within:bg-white transition-colors">
              <Mail className="h-5 w-5 text-gray-400 mr-3 flex-shrink-0" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  placeholder="e.g. Johndoe@gmail.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="w-full bg-transparent border-none outline-none text-gray-900 placeholder-gray-400"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
            </div>
          </div>

          {/* Phone Field */}
          <div className="relative">
            <div className="flex items-center bg-gray-50 rounded-2xl border border-gray-200 px-4 py-4 focus-within:border-gray-300 focus-within:bg-white transition-colors">
              <Phone className="h-5 w-5 text-gray-400 mr-3 flex-shrink-0" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  placeholder="e.g. (220) 222 -20002"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className="w-full bg-transparent border-none outline-none text-gray-900 placeholder-gray-400"
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>
            </div>
          </div>

          {/* Position Field */}
          <div className="relative">
            <div className="flex items-center bg-gray-50 rounded-2xl border border-gray-200 px-4 py-4 focus-within:border-gray-300 focus-within:bg-white transition-colors">
              <Briefcase className="h-5 w-5 text-gray-400 mr-3 flex-shrink-0" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Position</label>
                <input
                  type="text"
                  placeholder="e.g. Junior Front end Developer"
                  value={formData.position}
                  onChange={(e) => handleInputChange("position", e.target.value)}
                  className="w-full bg-transparent border-none outline-none text-gray-900 placeholder-gray-400"
                />
                {errors.position && <p className="text-red-500 text-xs mt-1">{errors.position}</p>}
              </div>
            </div>
          </div>

          {/* Description Field */}
          <div className="relative">
            <div className="flex items-start bg-gray-50 rounded-2xl border border-gray-200 px-4 py-4 focus-within:border-gray-300 focus-within:bg-white transition-colors">
              <FileText className="h-5 w-5 text-gray-400 mr-3 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  placeholder="e.g. Work experiences"
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  rows={4}
                  className="w-full bg-transparent border-none outline-none text-gray-900 placeholder-gray-400 resize-none"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <Button
              onClick={handleViewPDF}
              disabled={!isFormValid}
              className="flex-1 text-white font-semibold py-4 px-6 rounded-2xl transition-colors disabled:bg-black-300 disabled:cursor-not-allowed bg-[var(--brand-green,#28a745)] hover:bg-[var(--brand-green-hover,#218838)]"
            >
              <Eye className="mr-2 h-5 w-5" />
              View PDF
            </Button>
            <Button
              onClick={handleDownloadPDF}
              disabled={!isFormValid}
              className="flex-1 text-white font-semibold py-4 px-6 rounded-2xl transition-colors disabled:bg-black-300 disabled:cursor-not-allowed bg-[var(--brand-green,#28a745)] hover:bg-[var(--brand-green-hover,#218838)]"
            >
              <Download className="mr-2 h-5 w-5" />
              Download PDF
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
