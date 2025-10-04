import React from 'react';
import calander from '../../assets/ri_calendar-line.png'
import { toast } from 'react-toastify';

const Ticket = ({ ticket, hundleTicketClick, hundleClickCards }) => {

    const hundleClick = () => {
        hundleTicketClick()
        hundleClickCards(ticket)

        if (ticket.status === 'in progress') {
            toast.info('In progress card is added!!')
        }
        else if (ticket.status === 'Resolved') {
            toast.success('Resolved card is added!!')
        }
        else {
            toast('Card clicked!!')
        }
    }


    return (
        <div onClick={hundleClick} className='cursor-pointer'>

            <section className='w-111 h-45 bg-white rounded-lg p-5 shadow-xl'>
                <div className='flex items-center justify-between'>
                    <h3 className='text-[#001931] font-bold'>{ticket.title}</h3>
                    <div className='bg-gray-200 px-6 py-1 rounded-4xl flex items-center gap-2'>
                        <div className='bg-amber-300 w-5 h-5 rounded-full'></div>
                        <h5>{ticket.status}</h5>
                    </div>
                </div>

                <p className='text-[#627382] py-3'>{ticket.description}</p>

                <div className='flex justify-between items-center'>
                    <h4 className='text-[#627382]'>{ticket.number}</h4>
                    <h4 className='text-[#627382]'>{ticket.priority}</h4>
                    <h4 className='text-[#627382]'>{ticket.customer}</h4>
                    <div className='flex items-center gap-1'>
                        <img src={calander} alt="img" />
                        <h4 className='text-[#627382]'>{ticket.createdAt}</h4>
                    </div>
                </div>
            </section>


        </div>
    );
};

export default Ticket;
