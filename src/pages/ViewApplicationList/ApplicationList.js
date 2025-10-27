import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import { Link } from 'react-router-dom'

function ApplicationList() {

    const applications = [
        {
            id: '19234599',
            loanType: 'Home Loan',
            amount: 'Rs.10,00,000',
            status: 'Rejected',
            date: '11/05/2025'
        },
        {
            id: '16554599',
            loanType: 'Personal',
            amount: 'Rs.2,00,000',
            status: 'Pending',
            date: '09/06/2025'
        },
        {
            id: '11224599',
            loanType: 'Vehicle Loan',
            amount: 'Rs.15,00,000',
            status: 'Approved',
            date: '01/08/2025'
        },
        {
            id: '18884599',
            loanType: 'House Loan',
            amount: 'Rs.35,00,000',
            status: 'Approved',
            date: '21/09/2025'
        },
        {
            id: '18884599',
            loanType: 'Vehicle Loan',
            amount: 'Rs.35,00,000',
            status: 'Rejected',
            date: '30/09/2024'
        },
        {
            id: '18884599',
            loanType: 'Personal',
            amount: 'Rs.1,00,000',
            status: 'Pending',
            date: '01/09/2024'
        },

    ];

    const getStatusVariant = (status) => {
        switch (status.toLowerCase()) {
            case 'approved':
                return 'success';
                break;

            case 'pending':
                return 'warning';
                break;

            case 'rejected':
                return 'danger';
                break;

            default:
                return 'secondary'
                break;
        }

    }

    
    return (
        <div style={{ background: '#102233'}} className='min-vh-100'>
      
            <Navbar/>

        <div className="container-fluid mt-4 py-5" >    
            
            <div className='row mb-4 px-5'>
                <div className='col-12'>
                    <div className='card'>
                        <div className='card-body'>
                            <h3 className='card-title mb-2'>My Applications</h3>
                            <p className='text-muted'>View and Manage your loan applications from here</p>
                        </div>
                    </div>                
                </div>                
            </div>

            <div className='row px-5 '>
                <div className='col-12'>
                    <div className='table-responsive'>
                        <table className='table table-bordered table-hover'>
                            <thead className='table-light'>
                                <tr>
                                    <th>Application ID</th>
                                    <th>Loan Type</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                    <th>Date</th>      
                                    {/* <th>Actions</th>       */}
                                </tr>
                            </thead>

                            <tbody>
                                {applications.map((app)=>(
                                    <tr key={app.id}>
                                        <td>{app.id}</td>
                                        <td>{app.loanType}</td>
                                        <td>{app.amount}</td>
                                        <td ><span className={`badge bg-${getStatusVariant(app.status)}`}> {app.status}</span></td>
                                        <td>{app.date}</td>
                                        {/* <td><button className='btn btn-sm btn-outline-primary'>
                                        View</button></td> */}
                                    </tr>
                                ))}
                            </tbody>                            
                        </table>
                    </div>
                </div>
            </div>
        </div>

        </div>
        
    );
}

export default ApplicationList