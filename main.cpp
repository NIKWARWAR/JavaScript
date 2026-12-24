// Лабораторная работа 5. Синхронизация (простая версия в стиле вашего кода).
// Формат строки входных файлов: ИМЯ ЗНАЧЕНИЕ МОДИФИКАТОР
// Сборка: g++ -std=c++17 -O2 lab5_simple.cpp -o lab5_simple

#include <iostream>
#include <fstream>
#include <ctime>
#include <cstdio>
#include <cstdlib>
#include <string>
#include <vector>

// Разбирает строку "ИМЯ ЗНАЧЕНИЕ МОДИФИКАТОР". Возвращает false, если строка некорректна.
static bool parse_line(const std::string& line, std::string& name, double& value) {
    size_t first_space = line.find(' ');
    if (first_space == std::string::npos) return false;
    size_t second_space = line.find(' ', first_space + 1);

    name = line.substr(0, first_space);
    try {
        value = std::stod(line.substr(first_space + 1, second_space - first_space - 1));
    } catch (...) {
        return false;
    }
    return true;
}

static double seconds_since(clock_t start) {
    return double(clock() - start) / CLOCKS_PER_SEC;
}

int main() {
#ifdef _WIN32
    system("chcp 1251 > nul");
#endif

    // ---------- Задание 1: объединение файлов в output.txt ----------
    clock_t start_time = clock();

    const int file_count = 4;
    const char* file_names[] = {"file0.txt", "file1.txt", "file2.txt", "file3.txt"};

    std::vector<std::string> lines;   // все строки держим в памяти, чтобы задания 2 и 3 работали быстро
    lines.reserve(4000000);
    {
        std::ofstream output_file("output.txt");

        for (int i = 0; i < file_count; i++) {
            std::ifstream input_file(file_names[i]);
            if (!input_file) {
                std::cout << "Не удалось открыть " << file_names[i] << '\n';
                continue;
            }
            std::string line;

            while (std::getline(input_file, line)) {
                if (!line.empty() && line.back() == '\r') line.pop_back();  // CRLF -> LF
                if (line.empty()) continue;
                output_file << line << '\n';
                lines.push_back(line);
            }
        }
    }

    double work_seconds = seconds_since(start_time);

    std::cout << "Строк объединено: " << lines.size() << '\n';
    std::cout << "Время выполнения задания 1: " << work_seconds << " секунд\n";
    std::cout << "Нажмите Enter для продолжения...";
    std::cin.get();   // пауза

    // ---------- Задание 2: поиск объектов по имени -> name.txt ----------
    std::string object_name;

    std::cout << "Введите имя объекта: ";
    std::cin >> object_name;

    clock_t start_search_time = clock();

    int found = 0;
    {
        std::remove("name.txt");   // чтобы при повторном запуске строки не дублировались
        std::ofstream name_file("name.txt", std::ios::app);
        std::string name;
        double value;

        for (const std::string& line : lines) {
            if (parse_line(line, name, value) && name == object_name) {
                name_file << line << '\n';
                found++;
            }
        }
    }

    double search_seconds = seconds_since(start_search_time);

    std::cout << "Найдено объектов: " << found << ", записано в name.txt\n";
    std::cout << "Время выполнения задания 2: " << search_seconds << " секунд\n";

    // ---------- Задание 3: объекты со значением больше среднего -> more_than_avg.txt ----------
    clock_t start_avg_time = clock();

    std::vector<double> values(lines.size());
    std::vector<bool> valid(lines.size(), false);
    double sum = 0;
    long long count = 0;
    {
        std::string name;
        for (size_t i = 0; i < lines.size(); i++) {
            double value;
            if (parse_line(lines[i], name, value)) {
                values[i] = value;
                valid[i] = true;
                sum += value;
                count++;
            }
        }
    }

    double average = count ? sum / count : 0;
    long long more_count = 0;
    {
        std::ofstream avg_output("more_than_avg.txt");
        for (size_t i = 0; i < lines.size(); i++) {
            if (valid[i] && values[i] > average) {
                avg_output << lines[i] << '\n';
                more_count++;
            }
        }
    }

    double avg_seconds = seconds_since(start_avg_time);

    std::cout << "Среднее арифметическое: " << average << '\n';
    std::cout << "Объектов больше среднего: " << more_count << ", записано в more_than_avg.txt\n";
    std::cout << "Время выполнения задания 3: " << avg_seconds << " секунд\n";

#ifdef _WIN32
    system("pause");
#endif
    return 0;
}