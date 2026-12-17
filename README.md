# discordian-date-termux

A small helper for Termux neofetch on Android. It shows the Discordian date, from the Principia Discordia.

The Discordian calendar has 5 seasons of 73 days and a 5-day week. On leap years, St. Tib's Day is added outside the seasons. The year is the AD year plus 1166, written YOLD (Year of Our Lady of Discord).

```text
Setting Orange, Aftermath 58, 3192 YOLD
```

## 1. Install Node.js

Open Termux and run this if Node.js is not installed yet:

```sh
pkg install nodejs
```

## 2. Put the script in your home folder

Put `discordian-date.mjs` in `~` (your home folder). The script lives in `~`, and the neofetch config reads it from there.

Copy the code from this repo into `~/discordian-date.mjs`, or download it with curl:

```sh
curl -fsSL https://raw.githubusercontent.com/Tracyorama/discordian-date-termux/main/discordian-date.mjs -o ~/discordian-date.mjs
```

Test it:

```sh
node ~/discordian-date.mjs
node ~/discordian-date.mjs year
node ~/discordian-date.mjs season
```

The output is the full date, the year, or the season and day.

## 3. Add the getter function

Open the neofetch config:

```sh
nano ~/.config/neofetch/config.conf
```

Go to the end of the file and add:

```sh
get_discordian_date() { discordian_date=$(node ~/discordian-date.mjs); }
```

A getter must set a variable. Do not make the getter print. The line `info "Label" var` runs `get_var` and reads `$var`.

## 4. Add the line to print_info()

In the same file, find `print_info()`. Add this line after the Thelema lines:

```sh
info "Discordian" discordian_date
```

Save and close nano: press Ctrl+O, then Enter, then Ctrl+X.

## Note for phone screens

On a phone screen, the label column is about 33 characters wide. Long lines wrap to the left edge.

## License

MIT License. See [LICENSE](LICENSE).
