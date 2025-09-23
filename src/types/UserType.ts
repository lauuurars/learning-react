//archivo que se enfocará en registrar los tipos de la app

type User = {
    id: number,
    username: string,
    email: string
}

type UserCardProps = {
    userToShow: User,
    hide: boolean
}

export type { UserCardProps, User };