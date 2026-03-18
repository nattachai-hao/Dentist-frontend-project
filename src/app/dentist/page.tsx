import ListDentist from "@/components/ListDentist"
import getDentists from "@/libs/getdentists"

export default function Dentist() {

    const dentists = getDentists()

    return (
        <main className="!mt-15">
            <ListDentist dentistJson={dentists}/>
        </main>
    )
}