import React from 'react';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';
import { FormData } from '@/lib/types';

// Create styles
const styles = StyleSheet.create({
  page: { padding: 30, fontFamily: 'Helvetica' },
  section: { marginBottom: 20, display: 'flex', flexDirection: 'row' },
  label: { fontWeight: 'bold', width: '120px', fontSize: 12 },
  value: { fontSize: 12, flex: 1 },
  descriptionValue: { fontSize: 12, flex: 1, whiteSpace: 'pre-wrap' }
});

// Create Document Component
export const PdfDocument = ({ data }: { data: FormData }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.section}>
        <Text style={styles.label}>Name:</Text>
        <Text style={styles.value}>{data.name}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{data.email}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.label}>Phone Number:</Text>
        <Text style={styles.value}>{data.phone}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.label}>Position:</Text>
        <Text style={styles.value}>{data.position || 'N/A'}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.label}>Description:</Text>
        <Text style={styles.descriptionValue}>{data.description || 'N/A'}</Text>
      </View>
    </Page>
  </Document>
);