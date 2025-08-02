"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ChevronLeft, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Document, Page, Text, StyleSheet, pdf } from "@react-pdf/renderer"

interface FormData {
  name: string
  email: string
  phone: string
  position: string
  description: string
}

export default function PreviewPage() {
  const router = useRouter()
  const [formData, setFormData] = useState<FormData | null>(null)

  useEffect(() => {
    const storedData = localStorage.getItem("formData")
    if (storedData) {
      setFormData(JSON.parse(storedData))
    } else {
      router.push("/")
    }
  }, [router])

  const handleDownloadPDF = () => {
    if (!formData) return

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

  if (!formData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Button onClick={() => router.push("/")} variant="ghost" className="mb-6 text-gray-600 hover:text-gray-800 p-0">
          <ChevronLeft className="h-5 w-5 mr-1" />
          Back
        </Button>

        {/* Preview Container */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Preview Content */}
          <div className="p-8 md:p-12">
            <div className="max-w-2xl mx-auto">
              {/* Document Border */}
              <div className="border-2 border-gray-800 p-8 md:p-12 bg-white">
                <div className="space-y-6">
                  {/* Name */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8">
                    <div className="font-bold text-gray-900 text-lg sm:w-32 flex-shrink-0">Name:</div>
                    <div className="text-gray-600 text-lg">{formData.name}</div>
                  </div>

                  {/* Email */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8">
                    <div className="font-bold text-gray-900 text-lg sm:w-32 flex-shrink-0">Email:</div>
                    <div className="text-gray-600 text-lg">{formData.email}</div>
                  </div>

                  {/* Phone Number */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8">
                    <div className="font-bold text-gray-900 text-lg sm:w-32 flex-shrink-0">Phone Number:</div>
                    <div className="text-gray-600 text-lg">{formData.phone}</div>
                  </div>

                  {/* Position */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8">
                    <div className="font-bold text-gray-900 text-lg sm:w-32 flex-shrink-0">Position:</div>
                    <div className="text-gray-600 text-lg">{formData.position}</div>
                  </div>

                  {/* Description */}
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-8">
                    <div className="font-bold text-gray-900 text-lg sm:w-32 flex-shrink-0">Description:</div>
                    <div className="text-gray-600 text-lg whitespace-pre-wrap flex-1">
                      {formData.description || "No description provided"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Download Button */}
          <div className="bg-gray-50 px-8 py-6 border-t">
            <div className="max-w-2xl mx-auto">
              <Button
                onClick={handleDownloadPDF}
                className="w-full text-white font-semibold py-4 px-6 rounded-2xl transition-colors"
                style={{ backgroundColor: "#28a745" }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#218838")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#28a745")}
              >
                <Download className="mr-2 h-5 w-5" />
                Download PDF
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
