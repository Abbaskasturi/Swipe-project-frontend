import React from 'react';
import { useDispatch } from 'react-redux';
import { Input, Select, Space, Card, Typography } from 'antd';
import { setSearchTerm, setSortOrder } from '../../features/candidatesSlice'; 

const { Title } = Typography;
const { Search } = Input;
const { Option } = Select;

const SearchAndSort = () => {
    const dispatch = useDispatch();

    const handleSearch = (value) => {
        dispatch(setSearchTerm(value));
    };

    const handleSortChange = (value) => {
        dispatch(setSortOrder(value));
    };

    return (
        <Card>
            <Title level={5} style={{ marginBottom: '16px' }}>Filter & Sort</Title>
            <Space direction="vertical" style={{ width: '100%' }}>
                <Search
                    placeholder="Search by candidate name..."
                    onSearch={handleSearch}
                    onChange={(e) => handleSearch(e.target.value)}
                    allowClear
                    enterButton
                />
                <Select
                    defaultValue="none"
                    style={{ width: '100%' }}
                    onChange={handleSortChange}
                    aria-label="Sort by score"
                >
                    <Option value="none">Sort by Score</Option>
                    <Option value="desc">Highest to Lowest</Option>
                    <Option value="asc">Lowest to Highest</Option>
                </Select>
            </Space>
        </Card>
    );
};

export default SearchAndSort;