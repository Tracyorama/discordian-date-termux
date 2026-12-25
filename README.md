# discordian-date-termux

A small helper for Termux neofetch on Android. It shows the Discordian date, from the Principia Discordia.

The Discordian calendar has 5 seasons of 73 days and a 5-day week. On leap years, St. Tib's Day is added outside the seasons. The year is the AD year plus 1166, written YOLD (Year of Our Lady of Discord).

```text
Setting Orange, Aftermath 58, 3192 YOLD
```

## Prerequisites

Termux is the app where the commands run. Install it from [F-Droid](https://f-droid.org/packages/com.termux/) or [GitHub](https://github.com/termux/termux-app/releases). Do not install it from the Google Play Store. That version is old and no longer updated. Pick updates from F-Droid or GitHub, and do not mix them. If you install from one, keep updating from that one.

Node.js runs the script. Install it inside Termux:

```sh
pkg install nodejs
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

## 3. Add the getter functions

Open the neofetch config:

```sh
nano ~/.config/neofetch/config.conf
```

Near the other getters, add:

```sh
get_discordian_day() { discordian_day=$(node ~/discordian-date.mjs | cut -d, -f1); }
get_discordian_date() { discordian_date=$(node ~/discordian-date.mjs season); }
get_discordian_year() { discordian_year=$(node ~/discordian-date.mjs year | cut -d" " -f1); }
```

A getter must set a variable. Do not make the getter print. The line `info "Label" var` runs `get_var` and reads `$var`.

## 4. Add the three lines to print_info()

In the same file, find `print_info()`. Add these lines after the Thelema and Anno lines:

```sh
info "Discordian" discordian_day
info "Season" discordian_date
info "YOLD" discordian_year
```

The full line `Setting Orange, Aftermath 58, 3192 YOLD@ is too long for the column next to the logo and gets cut off. The setup splits it into three short lines instead. `node ~/discordian-date.mjs` alone still prints the full line.

In neofetch, this shows:

```text
Discordian: Setting Orange
Season: Aftermath 58
YOLD: 3192
```

Save and close nano: press Ctrl+O, then Enter, then Ctrl+X.

## License

MIT License. See [LICENSE](LICENSE).
