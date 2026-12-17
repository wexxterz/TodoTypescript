export default class Todo {

    title: string;
    date: Date;

    constructor(title: string, date: Date) {
        this.title = title;
        this.date = date;
    }

    render(): string {
        const formattedDate = this.date.toLocaleDateString('pl-PL');
        return `
            <p>${this.title} ${formattedDate}</p>
        `;
    }
}