import React, { useState } from 'react';
import { Upload, Button, message, Spin } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { uploadResumeAPI } from '../../api/interviewApi';

const ResumeUpload = ({ onUploadSuccess }) => {
  const [loading, setLoading] = useState(false);

  const handleUpload = async ({ file }) => {
    const formData = new FormData();
    formData.append('resume', file);
    setLoading(true);
    try {
      const data = await uploadResumeAPI(formData);
      message.success(`${file.name} uploaded and processed successfully.`);
      onUploadSuccess(data);
    } catch (error) {
      message.error(error.response?.data?.error || 'File upload failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Spin spinning={loading} tip="Analyzing resume...">
      <Upload customRequest={handleUpload} showUploadList={false} accept=".pdf,.docx">
        <Button icon={<UploadOutlined />}>Click to Upload Resume</Button>
      </Upload>
    </Spin>
  );
};

export default ResumeUpload;