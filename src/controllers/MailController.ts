import {
    Description,
    Controller,
    Command,
    Param,
    Option
} from "@wocker/core";
import {MailService} from "../services/MailService";
import {ProviderType} from "../types";


@Controller()
@Description("Mail commands")
export class MailController {
    public constructor(
        protected readonly mailService: MailService
    ) {}

    @Command("mail:ls")
    @Description("Displays a list of mail services, including name, type, container, and image details.")
    public async list(): Promise<string> {
        return this.mailService.list();
    }

    @Command("mail:create [name]")
    @Description("Creates a new mail service.")
    public async create(
        @Param("name")
        @Description("Service name. If omitted or already in use, you will be prompted to enter a name.")
        name?: string,
        @Option("type", "t")
        @Description(`Service type. Choose between "${ProviderType.values().join("\", \"")}"`)
        type?: ProviderType,
        @Option("image", "i")
        @Description("Custom Docker image to use.")
        image?: string
    ): Promise<void> {
        await this.mailService.create(name, type, image);
    }

    @Command("mail:upgrade [name]")
    @Description("Upgrade email service configuration.")
    public async upgrade(
        @Param("name")
        @Description("Name of the service to upgrade. Defaults to the configured default service.")
        name?: string,
        @Option("type", "t")
        @Description(`Set service type ("${ProviderType.values().join("\", \"")}").`)
        type?: ProviderType,
        @Option("image", "i")
        @Description("Specify custom Docker image.")
        image?: string
    ): Promise<void> {
        await this.mailService.upgrade(name, type, image);
    }

    @Command("mail:destroy <name>")
    @Description("Destroys a Mail service by name, with optional confirmation flags.")
    public async destroy(
        @Param("name")
        @Description("Name of the Mail service to destroy.")
        name: string,
        @Option("force", "f")
        @Description("Force destruction")
        force?: boolean,
        @Option("yes", "y")
        @Description("Skip confirmation")
        yes?: boolean
    ): Promise<void> {
        await this.mailService.destroy(name, force, yes);
    }

    @Command("mail:start [name]")
    @Description("Starts a Mail service by name, with an option to restart it if it's already running.")
    public async start(
        @Param("name")
        @Description("Name of the Mail service to start. Defaults to the configured default service; if none exists, you will be prompted to create one.")
        name?: string,
        @Option("restart", "r")
        @Description("Remove and recreate the service container if it already exists.")
        restart?: boolean
    ): Promise<void> {
        await this.mailService.start(name, restart);
    }

    @Command("mail:stop [name]")
    @Description("Stops a running Mail service by its name. If no name is provided, stops the default service.")
    public async stop(
        @Param("name")
        @Description("Name of the Mail service to stop. Defaults to the configured default service.")
        name?: string
    ): Promise<void> {
        await this.mailService.stop(name);
    }

    @Command("mail:use [name]")
    @Description("Sets a specified Mail service as the default or retrieves the current default service name if no service is specified.")
    public use(
        @Param("name")
        @Description("Name of the service to set as default. Omit to show the current default service name.")
        name?: string
    ): string|void {
        return this.mailService.use(name);
    }
}
