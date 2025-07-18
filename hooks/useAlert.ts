import Swal from 'sweetalert2';

export function useAlert() {
    return (message: string) => {
        Swal.fire({
            icon: 'success',
            html: `<p style=\"font-size:20px;color:#424242\">${message}</p>`,
            confirmButtonText: 'Close',
            confirmButtonColor: '#3a5ef1',
            customClass: { popup: 'rounded-popup', confirmButton: 'rounded-btn' },
            allowOutsideClick: false,
        });
    };
}
