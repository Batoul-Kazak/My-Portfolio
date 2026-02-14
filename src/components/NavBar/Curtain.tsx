
export default function Curtain({ setOpenSideBar }) {
    return (
        <div className='fixed top-0 bottom-0 left-0 right-0 bg-black/40 z-99' onClick={() => setOpenSideBar(false)}></div>
    )
}
