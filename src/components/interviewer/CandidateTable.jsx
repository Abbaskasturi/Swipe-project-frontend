import { Button, Table, Tag } from 'antd';
import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedCandidate } from '../../features/candidatesSlice';

const CandidateTable = () => {
    const dispatch = useDispatch();
    const { list: candidates, searchTerm, sortOrder } = useSelector((state) => state.candidates);

    const filteredAndSortedCandidates = useMemo(() => {
        let processedCandidates = candidates.filter(candidate =>
            candidate && candidate.details && candidate.details.email
        );

        if (searchTerm) {
            processedCandidates = processedCandidates.filter(candidate =>
                candidate.details.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (sortOrder === 'asc') {
            processedCandidates.sort((a, b) => a.finalScore - b.finalScore);
        } else if (sortOrder === 'desc') {
            processedCandidates.sort((a, b) => b.finalScore - a.finalScore);
        }

        return processedCandidates;
    }, [candidates, searchTerm, sortOrder]);


    const handleViewDetails = (email) => {
        dispatch(setSelectedCandidate(email));
    }

    const columns = [
        { title: 'Name', dataIndex: ['details', 'name'], key: 'name' },
        { title: 'Email', dataIndex: ['details', 'email'], key: 'email', responsive: ['md'] },
        {
            title: 'Final Score',
            dataIndex: 'finalScore',
            key: 'finalScore',
            render: (score) => <Tag color={score > 7 ? 'green' : score > 4 ? 'orange' : 'volcano'}>{score?.toFixed(2) || 'N/A'}</Tag>
        },
        {
            title: 'Action',
            key: 'action',
            render: (_, record) => (
                <Button onClick={() => handleViewDetails(record.details.email)}>View Details</Button>
            )
        }
    ];

    return (
        <Table
            columns={columns}
            dataSource={filteredAndSortedCandidates}
            rowKey={(record) => record.details.email}
            scroll={{ x: true }}
        />
    );
};

export default CandidateTable;

